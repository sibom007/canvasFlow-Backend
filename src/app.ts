import "dotenv/config";
import cors from "cors";
import router from "./routes";
import httpStatus from "http-status";
import { clerkMiddleware } from "@clerk/express";
import express, { NextFunction, Request, Response } from "express";
import globalErrorHandler from "./app/middlewares/globalErrorHandler";
import config from "./config";

const app = express();

app.use(
  cors({
    // Your frontend URL (no trailing slash)
    origin: "http://localhost:5173",

    // This is the part your error message is asking for
    credentials: true,

    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());
app.use(
  clerkMiddleware({
    publishableKey: config.clerk_publishable_key,
    secretKey: config.clerk_secret_key,
    clockSkewInMs: 10,
  }),
);
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  res.send({
    Message: "Canvas Is Runing",
  });
});

app.use("/api", router);
app.use(globalErrorHandler);

app.use((req: Request, res: Response, next: NextFunction) => {
  res.status(httpStatus.NOT_FOUND).json({
    success: false,
    message: "API NOT FOUND!",
    error: {
      path: req.originalUrl,
      message: "Your requested path is not found!",
    },
  });
});

export default app;
