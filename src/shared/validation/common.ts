import { z } from "zod";

export const uuidSchema = z.uuid({
  error: "有効なUUIDを指定してください",
});

export const emailSchema = z.email({
  error: "有効なメールアドレスを入力してください",
});

export const urlSchema = z.url({
  error: "有効なURLを入力してください",
});

export const booleanSchema = z.boolean({
  error: "真偽値を指定してください",
});
