import type { APIHandler } from "filesystem-routing/api";

import { getAuth } from "@/server/auth/auth";

export const GET: APIHandler = ({ request }) => {
  return getAuth().handler(request);
};

export const POST: APIHandler = ({ request }) => {
  return getAuth().handler(request);
};
