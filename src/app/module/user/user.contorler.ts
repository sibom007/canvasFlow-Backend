import { getAuth } from "@clerk/express";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import { userservise } from "./user.service";
// import { userservise } from "./user.service";

const syncUser = catchAsync(async (req, res) => {
  const result = await userservise.syncUserIntoDB(req.body);
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "User sync successfully",
    data: result,
  });
});

const getMyProfile = catchAsync(async (req, res) => {
  const { userId } = getAuth(req);
  const result = await userservise.getMyProfileInToDB(userId);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "",
    data: result,
  });
});
const getUserByEmail = catchAsync(async (req, res) => {
  const { email } = req.params;
  const result = await userservise.getUserByEmailInToDB(email);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "",
    data: result,
  });
});

export const UserControllers = {
  syncUser,
  getMyProfile,
  getUserByEmail,
};
