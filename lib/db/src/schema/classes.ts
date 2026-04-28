import { pgTable, text, serial, timestamp, integer, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const classTypeEnum = pgEnum("class_type", ["yoga", "pilates", "private"]);
export const classLevelEnum = pgEnum("class_level", ["beginner", "intermediate", "advanced", "all"]);

export const classesTable = pgTable("classes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  type: classTypeEnum("type").notNull(),
  description: text("description").notNull(),
  instructorName: text("instructor_name").notNull(),
  instructorAvatarUrl: text("instructor_avatar_url"),
  imageUrl: text("image_url"),
  videoUrl: text("video_url"),
  durationMinutes: integer("duration_minutes").notNull(),
  maxCapacity: integer("max_capacity").notNull(),
  spotsFilled: integer("spots_filled").notNull().default(0),
  priceInCents: integer("price_in_cents").notNull(),
  scheduledAt: timestamp("scheduled_at").notNull(),
  level: classLevelEnum("level").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertClassSchema = createInsertSchema(classesTable).omit({ id: true, createdAt: true });
export type InsertClass = z.infer<typeof insertClassSchema>;
export type ClassRow = typeof classesTable.$inferSelect;
