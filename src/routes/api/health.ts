import type { APIHandler } from "filesystem-routing/api";
import { APP_NAME } from "@/shared/constants/app";

export const GET: APIHandler = () => {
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
