import { createAuthClient } from "better-auth/client";

export const authClient = createAuthClient({
  basePath: "/api/auth",
});

export type AuthClient = typeof authClient;

export type AuthSession = typeof authClient.$Infer.Session;

export type AuthUser = AuthSession["user"];
