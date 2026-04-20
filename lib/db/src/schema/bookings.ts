import { pgTable, serial, timestamp, integer, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { membersTable } from "./members";
import { classesTable } from "./classes";

export const bookingStatusEnum = pgEnum("booking_status", ["confirmed", "cancelled", "attended"]);

export const bookingsTable = pgTable("bookings", {
  id: serial("id").primaryKey(),
  memberId: integer("member_id").notNull().references(() => membersTable.id),
  classId: integer("class_id").notNull().references(() => classesTable.id),
  status: bookingStatusEnum("status").notNull().default("confirmed"),
  bookedAt: timestamp("booked_at").notNull().defaultNow(),
});

export const insertBookingSchema = createInsertSchema(bookingsTable).omit({ id: true, bookedAt: true });
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookingsTable.$inferSelect;
