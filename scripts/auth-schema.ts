import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth/minimal";
import { drizzle } from "drizzle-orm/sqlite-proxy";

import { authOptions } from "../src/server/auth/options";

const db = drizzle(async () => {
  throw new Error("Schema generation must not execute SQL.");
});

export const auth = betterAuth({
  ...authOptions,

  baseURL: "http://localhost:3000",

  database: drizzleAdapter(db, {
    provider: "sqlite",
    transaction: false,
  }),
});
