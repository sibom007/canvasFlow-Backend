import httpStatus from "http-status";
import AppError from "../../Error/AppError";
import { User } from "../../schema/user-schema";
import { syncUserInput } from "./user.interface";
import { Board } from "../../schema/board-schema";

const syncUserIntoDB = async (payload: syncUserInput) => {
  const result = await User.findOneAndUpdate(
    { clerkId: payload.clerkId },
    payload,
    { upsert: true, new: true },
  );

  return result;
};

const getMyProfileInToDB = async (clerkId: string) => {
  if (!clerkId) {
    throw new AppError(httpStatus.NOT_FOUND, "clerkId not found!");
  }

  const result = await User.findOne({ clerkId }).populate("savedBoards");

  return result;
};

const getUserByEmailInToDB = async (email: string) => {
  if (!email) {
    throw new AppError(httpStatus.NOT_FOUND, "email not found!");
  }
  const result = await User.findOne({ email }).select(
    "name email profilePicture",
  );

  return result;
};

const getAllUsersInToDB = async (clerkId: string, boardId: string) => {
  // Current user
  const currentUser = await User.findOne({ clerkId });

  if (!currentUser) {
    throw new AppError(httpStatus.NOT_FOUND, "Current user not found!");
  }

  // Board
  const board = await Board.findById(boardId);

  if (!board) {
    throw new AppError(httpStatus.NOT_FOUND, "Board not found!");
  }

  // Collaborator ids
  const collaboratorIds = board.collaborators
    ? board.collaborators.map((c) => c.user)
    : [];

  const excludeIds = [
    currentUser._id.toString(),
    board.owner.toString(),
    ...collaboratorIds,
  ];

  // Get users except excluded users
  const result = await User.find({
    _id: { $nin: excludeIds },
    clerkId: { $ne: clerkId },
  })
    .select("name email profilePicture clerkId")
    .lean();

  return result;
};
export const userservise = {
  syncUserIntoDB,
  getMyProfileInToDB,
  getUserByEmailInToDB,
  getAllUsersInToDB,
};
