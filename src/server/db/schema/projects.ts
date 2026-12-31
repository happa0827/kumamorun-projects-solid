import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const projects = sqliteTable("projects", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),

  name: text("name").notNull(),

  description: text("description"),

  isArchived: integer("is_archived", {
    mode: "boolean",
  })
    .notNull()
    .default(false),

  createdAt: integer("created_at", {
    mode: "timestamp_ms",
  })
    .notNull()
    .$defaultFn(() => new Date()),

  updatedAt: integer("updated_at", {
    mode: "timestamp_ms",
  })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdate(() => new Date()),
});

export type Project = typeof projects.$inferSelect;

export type NewProject = typeof projects.$inferInsert;
