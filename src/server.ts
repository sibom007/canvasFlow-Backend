// import { Server } from "http";
// import config from "./config";
// import app from "./app";
// import dbConnect from "./config/db-connect";

// async function main() {

//   // Connect to Database
//   await dbConnect();

//   const server: Server = app.listen(config.port, () => {
//     console.log(`server is runing in port ${config.port}`);
//   });
// }
// main();

import { Server as HttpServer } from "http";
import app from "./app";
import config from "./config";
import { Server as SocketServer } from "socket.io";
import dbConnect from "./config/db-connect";

let server: HttpServer;

async function bootstrap() {
  try {
    // Database connction
    await dbConnect();

    //  socket io server
    server = new HttpServer(app);
    const io = new SocketServer(server, {
      cors: {
        origin: [config.cors_url!],
        methods: ["GET", "POST"],
        credentials: true,
      },
    });

    // --- Socket logic starts here ---
    io.on("connection", (socket) => {
      console.log("👤 User connected:", socket.id);

      // 1. Join a specific board room
      socket.on("join-board", (boardId: string) => {
        socket.join(boardId);
        console.log(`📡 Socket ${socket.id} joined room: ${boardId}`);
      });

      // 2. Handle Real-time Drawing (Movement/Scaling)
      socket.on("canvas-update", (data) => {
        // data contains: { boardId, canvasJSON } or { boardId, elementData }
        // .to(boardId) ensures only people on the same board see the move
        socket.to(data.boardId).emit("canvas-update-received", data);
      });

      // 3. Cursors (Optional but great for collaboration)
      socket.on("mouse-move", (data) => {
        socket.to(data.boardId).emit("mouse-move-received", {
          userId: socket.id,
          x: data.x,
          y: data.y,
        });
      });

      socket.on("disconnect", () => {
        console.log("👤 User disconnected");
      });
    });

    server = app.listen(config.port, () => {
      console.log(`🚀 CanvasFlow running on port ${config.port}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

// Global Rejection Handler (Needs access to the 'server' variable above)
process.on("unhandledRejection", (error) => {
  console.log("🔴 Unhandled Rejection detected. Closing server...");
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});

// Global Exception Handler
process.on("uncaughtException", (error) => {
  console.log("🔴 Uncaught Exception detected. Shutting down...");
  console.error(error);
  process.exit(1);
});

bootstrap();
