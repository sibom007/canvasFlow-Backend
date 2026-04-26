import httpStatus from "http-status";
import AppError from "../../Error/AppError";
import { User } from "../../schema/user-schema";
import { createBoardInput, updateBoardDataInput } from "./board.interface";
import { Board } from "../../schema/board-schema";

const createBoardIntoDB = async (payload: createBoardInput) => {
  const result = await Board.create(payload);
  return result;
};

const getMyBoardsInToDB = async (userId: string) => {
  const result = await Board.find({
    $or: [{ owner: userId }, { "collaborators.user": userId }],
  }).populate("owner", "name email profilePicture");

  return result;
};

const getSingleBoardInToDB = async (boardId: string, userId: string) => {
  const board = await Board.findById(boardId)
    .populate("owner", "name email profilePicture")
    .populate("collaborators.user", "name email profilePicture");

  if (!board) {
    throw new AppError(httpStatus.NOT_FOUND, "Board not found");
  }

  // Security check: Is it public or is the user involved?
  const isCollaborator = board.collaborators.some(
    (c) => c.user?._id.toString() === userId,
  );

  if (!board.isPublic && board.owner.toString() !== userId && !isCollaborator) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "You do not have access to this board",
    );
  }

  return board;
};

const updateBoardInDB = async (
  boardId: string,
  payload: Partial<updateBoardDataInput>,
) => {
  const result = await Board.findByIdAndUpdate(boardId, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};

const addCollaboratorToBoardInToDB = async (
  boardId: string,
  email: string,
  role: string,
) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "User with this email not found");
  }

  const result = await Board.findByIdAndUpdate(
    boardId,
    {
      $addToSet: { collaborators: { user: user._id, role } },
    },
    { new: true },
  );
  return result;
};

const deleteBoardInToDB = async (boardId: string, clerkId: string) => {
  // 1. Find the user's local ID using their Clerk ID
  const user = await User.findOne({ clerkId });
  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found");
  }

  // 2. Find the board
  const board = await Board.findById(boardId);
  if (!board) {
    throw new AppError(httpStatus.NOT_FOUND, "Board not found");
  }

  // 3. Security: Check if the requester is the OWNER
  // We compare the MongoDB ObjectIds as strings
  if (board.owner.toString() !== user._id.toString()) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "Only the owner can delete this board",
    );
  }

  // 4. Perform the deletion
  const result = await Board.findByIdAndDelete(boardId);
  return result;
};

export const BoardServise = {
  createBoardIntoDB,
  getMyBoardsInToDB,
  getSingleBoardInToDB,
  updateBoardInDB,
  addCollaboratorToBoardInToDB,
  deleteBoardInToDB,
};
