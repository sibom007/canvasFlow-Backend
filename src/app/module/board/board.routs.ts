import express from "express";
import validateRequest from "../../middlewares/validateRequest";
import { BoardValidations } from "./board.interface";
import { BoardControllers } from "./board.contorler";
import { requireAuth } from "../../middlewares/requireAuth";


const router = express.Router();

router.post(
  "/boards",
  requireAuth,
  validateRequest(BoardValidations.createBoardSchema),
  BoardControllers.createBoard,
);

router.get("/me-boards", requireAuth, BoardControllers.getMyBoards);

router.get("/board/:boardId", requireAuth, BoardControllers.getSingleBoard);

router.get(
  "/board/:boardId/collab",
  requireAuth,
  BoardControllers.getBoardCollab,
);

router.patch("/boards/:id", requireAuth, BoardControllers.updateBoardData);

router.patch(
  "/boards/:boardId/collab",
  requireAuth,
  BoardControllers.addCollaboratorToBoard,
);

router.patch(
  "/:boardId/collab/role",
  requireAuth,
  BoardControllers.updateCollaboratorToBoard,
);

router.delete(
  "/:boardId/collab/:userId",
  requireAuth,
  BoardControllers.deleteCollaboratorToBoard,
);

router.delete("/boards/:boardId", requireAuth, BoardControllers.deleteBoard);

export const BoardRoutes = router;
