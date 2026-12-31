import "server-only";

import { desc, eq } from "drizzle-orm";

import type { Database } from "@/server/db/client";
import { projects } from "@/server/db/schema";
import type { NewProject, Project } from "@/server/db/schema";

type CreateProjectInput = Pick<NewProject, "name" | "description">;

type UpdateProjectInput = Partial<Pick<Project, "name" | "description" | "isArchived">>;

export function createProjectRepository(db: Database) {
  return {
    async findAll(): Promise<Project[]> {
      return db.select().from(projects).orderBy(desc(projects.createdAt));
    },

    async findById(id: string): Promise<Project | null> {
      const [project] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);

      return project ?? null;
    },

    async create(input: CreateProjectInput): Promise<Project> {
      const [project] = await db.insert(projects).values(input).returning();

      if (!project) {
        throw new Error("Failed to create project");
      }

      return project;
    },

    async update(id: string, input: UpdateProjectInput): Promise<Project | null> {
      const [project] = await db.update(projects).set(input).where(eq(projects.id, id)).returning();

      return project ?? null;
    },

    async delete(id: string): Promise<boolean> {
      const [project] = await db
        .delete(projects)
        .where(eq(projects.id, id))
        .returning({ id: projects.id });

      return project !== undefined;
    },
  };
}
