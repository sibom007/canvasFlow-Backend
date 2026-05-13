import express from "express";
import validateRequest from "../../middlewares/validateRequest";
import { syncUserSchema } from "./user.interface";
import { UserControllers } from "./user.contorler";
import { requireAuth } from "../../middlewares/requireAuth";

const router = express.Router();

router.post("/sync", validateRequest(syncUserSchema), UserControllers.syncUser);


router.get("/me", requireAuth, UserControllers.getMyProfile);

router.get("/:email", requireAuth, UserControllers.getUserByEmail);

router.get("/collab-user/:boardId", requireAuth, UserControllers.getAllUser);

export const UserRoutes = router;
