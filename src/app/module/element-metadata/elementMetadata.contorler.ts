import httpStatus from "http-status";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import { ElementMetadataServices } from "./elementMetadata.service";

const getElementMetadata = catchAsync(async (req, res) => {
  const { boardId, elementId } = req.params;
  const result = await ElementMetadataServices.getMetadataInToDB(
    boardId,
    elementId,
  );
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Metadata retrieved successfully",
    data: result,
  });
});

const upsertElementMetadata = catchAsync(async (req, res) => {
  const { boardId, elementId } = req.params;
  const result = await ElementMetadataServices.upsertMetadataInToDB(
    boardId,
    elementId,
    req.body,
  );
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Metadata updated successfully",
    data: result,
  });
});

const deleteElementMetadata = catchAsync(async (req, res) => {
  const { boardId, elementId } = req.params;

  const result = await ElementMetadataServices.deleteMetadataInToDB(
    boardId,
    elementId,
  );
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Metadata delete successfully",
    data: result,
  });
});

export const ElementMetadataControllers = {
  getElementMetadata,
  upsertElementMetadata,
  deleteElementMetadata,
};
