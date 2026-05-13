import { Server, Socket } from "socket.io";
import { Server as HttpServer } from "http";
import { ElementUpdateData } from "../types/socket.type";
import { SOCKET_KEY } from "../utils/socket-key";
import { User } from "../app/schema/user-schema";

export const setupSocket = (httpServer: HttpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
      credentials: true,
    },
    transports: ["websocket", "polling"],
  });

  // boardNamespace "/board"
  const boardNamespace = io.of("/board");

  boardNamespace.on("connection", (socket) => {
    // 1. JOIN BOARD ROOM
    socket.on(
      SOCKET_KEY.BOARD_JOIN_USER,
      async ({ boardId, clerkId }: { boardId: string; clerkId: string }) => {
        try {
          if (!boardId || !clerkId) return;

          // 1. Join the room
          await socket.join(boardId);
          console.log(`User ${clerkId} joined board ${boardId}`);

          // 2. Fetch User Data (Assuming Mongoose/Prisma)
          // Use await because database calls are asynchronous
          const user = await User.findOne({ clerkId });

          if (!user) {
            console.error("User not found in database");
            return;
          }

          // 3. Notify others in the board with USER DATA
          // It is better to send the user object so the frontend can show who joined
          socket.to(boardId).emit(SOCKET_KEY.USER_JOINED, {
            socketId: socket.id,
            user: {
              id: user._id,
              name: user.name,
              profilePicture: user.profilePicture, // Send only what's necessary
            },
          });

          // Optional: Log the room size for debugging
          const room = boardNamespace.adapter.rooms.get(boardId);
          console.log(`Board ${boardId} total users: ${room?.size || 0}`);
        } catch (error) {
          console.error("Error in BOARD_JOIN_USER:", error);
        }
      },
    );

    // 2. ADD NEW SHAPE
    socket.on(SOCKET_KEY.ADD_SHAP, (payload: ElementUpdateData) => {
      if (!payload.boardId) return;
      // Broadcast to everyone else in that board
      socket.to(payload.boardId).emit(SOCKET_KEY.SHAP_ADDED_RECEIVED, payload);
    });

    // 3. REAL-TIME ELEMENT UPDATE (Drag/Resize/Rotate)
    socket.on(SOCKET_KEY.ELEMENT_UPDATE, (payload: ElementUpdateData) => {
      if (!payload.boardId) return;

      /* 
         Use .volatile to ensure high-frequency updates (like dragging) 
         don't buffer. If the network is slow, it drops old packets 
         to keep the current position live.
      */
      socket.volatile
        .to(payload.boardId)
        .emit(SOCKET_KEY.ELEMENT_UPDATE_RECEIVED, payload);
    });

    // 4. BULK UPDATES (For undo/redo or cleaning)
    socket.on(SOCKET_KEY.BULK_ELEMENT_UPDATE, ({ boardId, updates }) => {
      if (!boardId) return;
      socket
        .to(boardId)
        .emit(SOCKET_KEY.BULK_ELEMENT_UPDATE_RECEIVED, { updates });
    });

    socket.on("disconnect", (reason) => {
      console.log(`⚔️ User disconnected: ${socket.id} (Reason: ${reason})`);
    });
  });

  return io;
};
