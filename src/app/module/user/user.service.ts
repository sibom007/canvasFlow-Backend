import httpStatus from "http-status";
import AppError from "../../Error/AppError";
import { User } from "../../schema/user-schema";
import { syncUserInput } from "./user.interface";

const syncUserIntoDB = async (payload: syncUserInput) => {
  const result = await User.findOneAndUpdate(
    { clerkId: payload.clerkId },
    payload,
    { upsert: true, new: true },
  );
  return result;
};

const getMyProfileInToDB = async (userId: string | null) => {
  if (!userId) {
    throw new AppError(httpStatus.NOT_FOUND, "userId not found!");
  }

  const result = await User.findOne({ clerkId: userId }).populate(
    "savedBoards",
  );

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

export const userservise = {
  syncUserIntoDB,
  getMyProfileInToDB,
  getUserByEmailInToDB,
};
