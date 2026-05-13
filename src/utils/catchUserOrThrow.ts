import httpStatus from "http-status";
import { User } from "../app/schema/user-schema";
import AppError from "../app/Error/AppError";

export const catchUserOrThrow = async (clerkId: string) => {
  const user = await User.findOne({ clerkId });

  if (!user) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      "User record not found. Please sync your account.",
    );
  }

  return user;
};
