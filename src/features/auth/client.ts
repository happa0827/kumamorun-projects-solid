import { passkeyClient } from "@better-auth/passkey/client";
import { createAuthClient } from "better-auth/client";

export const authClient = createAuthClient({
  basePath: "/api/auth",

  plugins: [passkeyClient()],
});

export type AuthClient = typeof authClient;

export type AuthSession = typeof authClient.$Infer.Session;

export type AuthUser = AuthSession["user"];
