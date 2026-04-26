import { Schema, model, InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    clerkId: { type: String, required: true, unique: true },
    profilePicture: { type: String },
    savedBoards: [{ type: Schema.Types.ObjectId, ref: "Board" }],
  },
  { timestamps: true },
);

export type TUser = InferSchemaType<typeof userSchema>;
export const User = model<TUser>("User", userSchema);
