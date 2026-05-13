import httpStatus from "http-status";
import AppError from "../../Error/AppError";
import { User } from "../../schema/user-schema";
import {
  createBoardInput,
  updateBoardDataInput,
  updateCollaboratorInput,
} from "./board.interface";
import { Board } from "../../schema/board-schema";
import { catchUserOrThrow } from "../../../utils/catchUserOrThrow";

const createBoardIntoDB = async (
  clerkId: string,
  payload: createBoardInput,
) => {
  const user = await catchUserOrThrow(clerkId);

  const result = await Board.create({
    ...payload,

    owner: user._id,
  });
  return result;
};

const getMyBoardsInToDB = async (clerkId: string) => {
  const user = await catchUserOrThrow(clerkId);

  const result = await Board.find({
    $or: [{ owner: user._id }, { "collaborators.user": user._id }],
  }).populate("owner", "name email profilePicture clerkId");

  return result;
};

const getSingleBoardInToDB = async (boardId: string, clerkId: string) => {
  const board = await Board.findById(boardId)
    .populate("owner", "name email profilePicture clerkId")
    .populate("collaborators.user", "name email profilePicture clerkId");

  if (!board) {
    throw new AppError(httpStatus.NOT_FOUND, "Board not found");
  }

  // Security check: Is it public or is the user involved?
  const isCollaborator = board.collaborators.some(
    (c) => c.user?._id.toString() === clerkId,
  );

  if (
    !board.isPublic &&
    board.owner.toString() !== clerkId &&
    !isCollaborator
  ) {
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
  userId: string,
  role: string,
) => {
  const user = await User.findOne({ _id: userId });

  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "User with this Id not found");
  }

  const result = await Board.findByIdAndUpdate(
    boardId,
    {
      $addToSet: { collaborators: { user: user._id, role } },
    },
    { new: true },
  );

  await User.findByIdAndUpdate(user._id, {
    $addToSet: { savedBoards: boardId },
  });

  return result;
};

const deleteBoardInToDB = async (boardId: string, clerkId: string) => {
  const user = await catchUserOrThrow(clerkId);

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

const updateBoardCollabInDB = async (
  boardId: string,
  payload: Partial<updateCollaboratorInput>,
) => {
  const existingUpdate = await Board.findOneAndUpdate(
    {
      _id: boardId,
      "collaborators.user": payload.userId,
    },
    {
      $set: {
        "collaborators.$.role": payload.role,
      },
    },
    {
      new: true,
      runValidators: true,
    },
  );

  return existingUpdate;
};

const deleteBoardCollabInDB = async (boardId: string, userId: string) => {
  const updatedBoard = await Board.findByIdAndUpdate(
    boardId,
    {
      $pull: {
        collaborators: {
          user: userId,
        },
      },
    },
    {
      new: true,
      runValidators: true,
    },
  );

  return updatedBoard;
};

const getBoardCollabInDB = async (boardId: string) => {
  const result = await Board.findById(
    { _id: boardId },
    { new: true, runValidators: true },
  ).populate({
    path: "collaborators.user", // Path to the field in the array
    select: "name email profilePicture clerkId", // Only get the fields you need
  });
  return result;
};

export const BoardServise = {
  createBoardIntoDB,
  getMyBoardsInToDB,
  getSingleBoardInToDB,
  updateBoardInDB,
  addCollaboratorToBoardInToDB,
  deleteBoardInToDB,
  updateBoardCollabInDB,
  deleteBoardCollabInDB,
  getBoardCollabInDB,
};
