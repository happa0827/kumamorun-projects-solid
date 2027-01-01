import "server-only";

import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth/minimal";

import { getDb } from "@/server/db/client";
import * as schema from "@/server/db/schema";
import { getAuthSecret, getAuthUrl } from "@/server/infrastructure/env";

import { createAuthOptions } from "./options";

export function getAuth() {
  const baseURL = getAuthUrl();

  return betterAuth({
    ...createAuthOptions(baseURL),

    baseURL,
    basePath: "/api/auth",

    secret: getAuthSecret(),

    database: drizzleAdapter(getDb(), {
      provider: "sqlite",
      schema,
      transaction: false,
    }),
  });
}

export type Auth = ReturnType<typeof getAuth>;

export type Session = Auth["$Infer"]["Session"];

export type User = Session["user"];
