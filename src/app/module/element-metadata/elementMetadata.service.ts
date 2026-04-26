import { ElementMetadata } from "../../schema/element-metadata-schema";
import { upsertMetadataInput } from "./elementMetadata.interface";

const getMetadataInToDB = async (boardId: string, elementId: string) => {
  const result = await ElementMetadata.findOne({ boardId, elementId });
  return result;
};

const upsertMetadataInToDB = async (
  boardId: string,
  elementId: string,
  payload: upsertMetadataInput,
) => {
  // We use findOneAndUpdate with upsert: true
  // This creates the doc if it doesn't exist, or updates it if it does.
  const result = await ElementMetadata.findOneAndUpdate(
    { boardId, elementId },
    { ...payload, boardId, elementId },
    { upsert: true, new: true, runValidators: true },
  );
  return result;
};

const deleteMetadataInToDB = async (boardId: string, elementId: string) => {
  const result = await ElementMetadata.findOneAndDelete({ boardId, elementId });
  return result;
};

export const ElementMetadataServices = {
  getMetadataInToDB,
  upsertMetadataInToDB,
  deleteMetadataInToDB,
};
