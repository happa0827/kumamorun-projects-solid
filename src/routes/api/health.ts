import type { APIHandler } from "filesystem-routing/api";

import { APP_NAME } from "@/shared/constants/app";
import { getAuthSecret } from "@/server/infrastructure/env";

export const GET: APIHandler = () => {
  if (import.meta.env.DEV) {
    getAuthSecret();
  }

  return Response.json(
    {
      app: APP_NAME,
      status: "ok",
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
};
