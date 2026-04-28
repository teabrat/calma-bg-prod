import { pgTable, serial, timestamp, integer, text, pgEnum, uniqueIndex } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { membersTable } from "./members";
import { classesTable } from "./classes";

export const paymentStatusEnum = pgEnum("payment_status", ["pending", "paid", "refunded", "free"]);

export const userAccessTable = pgTable(
  "user_access",
  {
    id: serial("id").primaryKey(),
    memberId: integer("member_id").notNull().references(() => membersTable.id, { onDelete: "cascade" }),
    classId: integer("class_id").notNull().references(() => classesTable.id, { onDelete: "cascade" }),
    paymentStatus: paymentStatusEnum("payment_status").notNull().default("paid"),
    transactionId: text("transaction_id"),
    grantedAt: timestamp("granted_at").notNull().defaultNow(),
    expiresAt: timestamp("expires_at"),
  },
  (t) => ({
    uniqMemberClass: uniqueIndex("user_access_member_class_unique").on(t.memberId, t.classId),
  }),
);

export const insertUserAccessSchema = createInsertSchema(userAccessTable).omit({ id: true, grantedAt: true });
export type InsertUserAccess = z.infer<typeof insertUserAccessSchema>;
export type UserAccess = typeof userAccessTable.$inferSelect;
