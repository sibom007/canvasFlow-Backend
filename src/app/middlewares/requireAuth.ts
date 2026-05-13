import { Request, Response, NextFunction } from "express";
import { getAuth } from "@clerk/express";
import AppError from "../Error/AppError";
import httpStatus from "http-status";

export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {

  try {
    const auth = getAuth(req);

    if (!auth.userId) {
      return next(
        new AppError(
          httpStatus.UNAUTHORIZED,
          "You must be logged in to access this resource.",
        ),
      );
    }

    req.clerkId = auth.userId;

    next();
  } catch (error) {
    // This block only runs if getAuth() itself fails (e.g. middleware missing)
    console.error("Auth Middleware Error:", error);
    return res.status(500).json({
      error: "Internal Server Error",
      message: "Authentication could not be processed.",
    });
  }
};
