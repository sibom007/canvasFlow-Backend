import { Schema, model, InferSchemaType } from "mongoose";

const boardSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    collaborators: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        role: { type: String, enum: ["editor", "viewer"], default: "viewer" },
      },
    ],
    // This holds the Fabric.js canvas state
    data: { type: Schema.Types.Mixed, default: {} },
    thumbnail: { type: String },
    isPublic: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export type TBoard = InferSchemaType<typeof boardSchema>;
export const Board = model<TBoard>("Board", boardSchema);
