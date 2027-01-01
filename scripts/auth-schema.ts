import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth/minimal";
import { drizzle } from "drizzle-orm/sqlite-proxy";

import { createAuthOptions } from "../src/server/auth/options";

const db = drizzle(async () => {
  throw new Error("Schema generation must not execute SQL.");
});

const baseURL = "http://localhost:3000";

export const auth = betterAuth({
  ...createAuthOptions(baseURL),

  baseURL,

  database: drizzleAdapter(db, {
    provider: "sqlite",
    transaction: false,
  }),
});
