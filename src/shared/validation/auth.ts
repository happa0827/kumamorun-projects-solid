import { z } from "zod";

import { AUTH_LIMITS } from "@/shared/constants/auth";

export const authNameSchema = z
  .string({ error: "ユーザー名を入力してください" })
  .trim()
  .min(AUTH_LIMITS.name.min, {
    error: "ユーザー名を入力してください",
  })
  .max(AUTH_LIMITS.name.max, {
    error: `ユーザー名は${AUTH_LIMITS.name.max}文字以内で入力してください`,
  });

export const authEmailSchema = z
  .string({ error: "メールアドレスを入力してください" })
  .trim()
  .min(1, {
    error: "メールアドレスを入力してください",
  })
  .pipe(
    z.email({
      error: "正しいメールアドレスを入力してください",
    }),
  );

export const loginPasswordSchema = z.string({ error: "パスワードを入力してください" }).min(1, {
  error: "パスワードを入力してください",
});

export const registerPasswordSchema = z
  .string({ error: "パスワードを入力してください" })
  .min(AUTH_LIMITS.password.min, {
    error: `パスワードは${AUTH_LIMITS.password.min}文字以上で入力してください`,
  })
  .max(AUTH_LIMITS.password.max, {
    error: `パスワードは${AUTH_LIMITS.password.max}文字以内で入力してください`,
  });

export const loginSchema = z.strictObject({
  email: authEmailSchema,
  password: loginPasswordSchema,
});

export const registerSchema = z
  .strictObject({
    name: authNameSchema,
    email: authEmailSchema,
    password: registerPasswordSchema,
    confirmPassword: z.string({ error: "確認用パスワードを入力してください" }).min(1, {
      error: "確認用パスワードを入力してください",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "パスワードが一致しません",
    path: ["confirmPassword"],
  });

export type LoginInput = z.infer<typeof loginSchema>;

export type RegisterInput = z.infer<typeof registerSchema>;
