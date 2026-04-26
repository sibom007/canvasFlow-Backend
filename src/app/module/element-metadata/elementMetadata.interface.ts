import { z } from "zod";

const upsertMetadataSchema = z.object({
  notes: z.string().optional(),
  links: z.array(z.string().url()).optional(),
  codeSnippets: z
    .array(
      z.object({
        language: z.string(),
        code: z.string(),
      }),
    )
    .optional(),
  attachments: z
    .array(
      z.object({
        name: z.string(),
        url: z.string().url(),
        fileType: z.string(),
      }),
    )
    .optional(),
});

export type upsertMetadataInput = z.infer<typeof upsertMetadataSchema>;

export const ElementMetadataValidations = { upsertMetadataSchema };
