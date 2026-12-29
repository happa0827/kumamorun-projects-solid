import type { APIHandler } from "filesystem-routing/api";

export const GET: APIHandler = () => {
  return Response.json(
    {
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
