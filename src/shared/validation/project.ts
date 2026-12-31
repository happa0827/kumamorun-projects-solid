import { z } from "zod";

import { uuidSchema } from "./common";

export const projectIdSchema = uuidSchema;

export const projectNameSchema = z
  .string({
    error: "プロジェクト名を入力してください",
  })
  .trim()
  .min(1, {
    error: "プロジェクト名を入力してください",
  })
  .max(100, {
    error: "プロジェクト名は100文字以内で入力してください",
  });

export const projectDescriptionSchema = z
  .string({
    error: "説明は文字列で入力してください",
  })
  .trim()
  .max(1000, {
    error: "説明は1000文字以内で入力してください",
  });

export const createProjectSchema = z.strictObject({
  name: projectNameSchema,
  description: projectDescriptionSchema.nullish(),
});

export const updateProjectSchema = z
  .strictObject({
    name: projectNameSchema.optional(),
    description: projectDescriptionSchema.nullish(),
    isArchived: z
      .boolean({
        error: "アーカイブ状態が正しくありません",
      })
      .optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    error: "更新する項目を指定してください",
  });

export type CreateProjectInput = z.infer<typeof createProjectSchema>;

export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;

export type ProjectId = z.infer<typeof projectIdSchema>;
