import z from "zod";

export const syncUserSchema = z.object({
  clerkId: z.string().min(6).max(100),
  email: z.string().email(),
  name: z.string().min(2).max(60),
  profilePicture: z.string().url(),
});

export type syncUserInput = z.infer<typeof syncUserSchema>;
