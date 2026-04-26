import express from "express";
import validateRequest from "../../middlewares/validateRequest";
import { requireAuth } from "../../middlewares/requireAuth";
import { ElementMetadataValidations } from "./elementMetadata.interface";
import { ElementMetadataControllers } from "./elementMetadata.contorler";

const router = express.Router();

router.get(
  "/:boardId/:elementId",
  requireAuth,
  ElementMetadataControllers.getElementMetadata,
);

router.patch(
  "/:boardId/:elementId",
  requireAuth,
  validateRequest(ElementMetadataValidations.upsertMetadataSchema),
  ElementMetadataControllers.upsertElementMetadata,
);

router.delete(
  "/:boardId/:elementId",
  requireAuth,
  ElementMetadataControllers.deleteElementMetadata,
);

export const ElementMetadataRoutes = router;
