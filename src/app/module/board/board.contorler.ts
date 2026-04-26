import { getAuth } from "@clerk/express";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import { BoardServise } from "./board.service";

const createBoard = catchAsync(async (req, res) => {
  const result = await BoardServise.createBoardIntoDB(req.body);
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "board create successfully!",
    data: result,
  });
});

const getMyBoards = catchAsync(async (req, res) => {
  const { userId } = getAuth(req);

  const result = await BoardServise.getMyBoardsInToDB(userId!);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "",
    data: result,
  });
});

const getSingleBoard = catchAsync(async (req, res) => {
  const { boardId } = req.params;
  const { userId } = getAuth(req);
  const result = await BoardServise.getSingleBoardInToDB(boardId, userId!);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "",
    data: result,
  });
});

const updateBoardData = catchAsync(async (req, res) => {
  const { boardId } = req.params;

  const result = await BoardServise.updateBoardInDB(boardId, req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "update board successfully!",
    data: result,
  });
});

const addCollaboratorToBoard = catchAsync(async (req, res) => {
  const { boardId } = req.params;
  const { email, role } = req.body;
  const result = await BoardServise.addCollaboratorToBoardInToDB(
    boardId,
    email,
    role,
  );
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Collaborator added successfully!",
    data: result,
  });
});

const deleteBoard = catchAsync(async (req, res) => {
  const { boardId } = req.params;
  const { userId } = getAuth(req);
  const result = await BoardServise.deleteBoardInToDB(boardId, userId!);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Board Delete successfully!",
    data: result,
  });
});

export const BoardControllers = {
  createBoard,
  getMyBoards,
  getSingleBoard,
  updateBoardData,
  addCollaboratorToBoard,
  deleteBoard,
};
