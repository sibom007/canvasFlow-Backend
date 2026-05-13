import { z } from "zod";

const createBoardSchema = z.object({
  name: z
    .string({
      required_error: "Board name is required",
    })
    .min(1)
    .max(50)
    .trim(),
  isPublic: z.boolean().optional(),
});

export type createBoardInput = z.infer<typeof createBoardSchema>;

const updateBoardDataSchema = z.object({
  data: z.record(z.any()).optional(),
  name: z.string().optional(),
  thumbnail: z.string().optional(),
  isPublic: z.boolean().optional(),
});
export type updateBoardDataInput = z.infer<typeof updateBoardDataSchema>;

const addCollaboratorSchema = z.object({
  body: z.object({
    email: z.string().email("Invalid email address"),
    role: z.enum(["editor", "viewer"]).default("viewer"),
  }),
});
export type addCollaboratorInput = z.infer<typeof addCollaboratorSchema>;

const updateCollaboratorSchema = z.object({
  userId: z.string(),
  role: z.enum(["editor", "viewer"]).default("viewer"),
});
export type updateCollaboratorInput = z.infer<typeof updateCollaboratorSchema>;



export const BoardValidations = {
  createBoardSchema,
  updateBoardDataSchema,
  addCollaboratorSchema,
};
