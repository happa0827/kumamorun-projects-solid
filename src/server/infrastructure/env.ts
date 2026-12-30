import "server-only";

import { env } from "cloudflare:workers";

export function getAuthSecret(): string {
  const secret = env.BETTER_AUTH_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("BETTER_AUTH_SECRET is missing or invalid");
  }

  return secret;
}
