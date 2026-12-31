import type { APIHandler } from "filesystem-routing/api";

import { getDb } from "@/server/db/client";
import { createProjectRepository } from "@/server/repositories/project";

const TEST_NAME = "__crud_test__";

export const POST: APIHandler = async ({ request }) => {
  if (!import.meta.env.DEV || request.headers.get("X-DB-Test") !== "1") {
    return new Response(null, { status: 404 });
  }

  const repository = createProjectRepository(getDb());

  // Create
  const created = await repository.create({
    name: TEST_NAME,
    description: "Created",
  });

  // Read
  const found = await repository.findById(created.id);

  // Update
  const updated = await repository.update(created.id, {
    description: "Updated",
    isArchived: true,
  });

  return Response.json({
    id: created.id,
    create: created.name === TEST_NAME,
    read: found?.id === created.id,
    update: updated?.description === "Updated" && updated.isArchived === true,
    project: updated,
  });
};

export const DELETE: APIHandler = async ({ request }) => {
  if (!import.meta.env.DEV || request.headers.get("X-DB-Test") !== "1") {
    return new Response(null, { status: 404 });
  }

  const id = new URL(request.url).searchParams.get("id");

  if (!id) {
    return Response.json({ error: "id is required" }, { status: 400 });
  }

  const repository = createProjectRepository(getDb());

  const project = await repository.findById(id);

  if (project?.name !== TEST_NAME) {
    return Response.json({ error: "Test project not found" }, { status: 404 });
  }

  const deleted = await repository.delete(id);
  const remaining = await repository.findById(id);

  return Response.json({
    delete: deleted,
    verified: remaining === null,
  });
};
