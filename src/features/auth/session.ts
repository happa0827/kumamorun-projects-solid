import { authClient } from "./client";

import type { AuthUser } from "./client";

export async function getCurrentUser(): Promise<AuthUser | null> {
  const { data, error } = await authClient.getSession();

  if (error) {
    throw new Error(error.message ?? "セッションの取得に失敗しました");
  }

  return data?.user ?? null;
}
