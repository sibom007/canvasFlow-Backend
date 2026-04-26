import express from "express";
import validateRequest from "../../middlewares/validateRequest";
import { BoardValidations } from "./board.interface";
import { BoardControllers } from "./board.contorler";
import { requireAuth } from "../../middlewares/requireAuth";

const router = express.Router();

router.post(
  "/boards",
  validateRequest(BoardValidations.createBoardSchema),
  BoardControllers.createBoard,
);

router.get("/me-boards", requireAuth, BoardControllers.getMyBoards);

router.get("/boards/:boardId", requireAuth, BoardControllers.getSingleBoard);

router.patch("/boards/:id", requireAuth, BoardControllers.updateBoardData);
router.patch(
  "/boards/:id/collab",
  requireAuth,
  BoardControllers.addCollaboratorToBoard,
);
router.delete("/boards/:id", requireAuth, BoardControllers.deleteBoard);

export const BoardRoutes = router;
