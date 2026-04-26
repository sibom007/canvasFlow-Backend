import { Request, Response, NextFunction } from "express";
import { getAuth } from "@clerk/express";
import AppError from "../Error/AppError";
import httpStatus from "http-status";

/**
 * Middleware to protect routes.
 * Checks for a valid Clerk userId before allowing the request to proceed.
 */
export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // getAuth(req) returns an object containing userId, sessionId, etc.
    const { userId } = getAuth(req);

    if (!userId) {
      throw new AppError(
        httpStatus.UNAUTHORIZED,
        "You must be logged in to access this resource.",
      );
    }

    next();
  } catch (error) {
    return res.status(401).json({
      error: "Invalid Auth Token",
      message: "Your session may have expired.",
    });
  }
};
