import { Router } from "express";
import { db, membersTable, classesTable, bookingsTable } from "@workspace/db";
import { eq, and, gte, sql } from "drizzle-orm";
import { formatClass } from "./classes";

const router = Router();

router.get("/stats/studio", async (req, res) => {
  const totalMembersResult = await db.select({ count: sql<number>`count(*)::int` }).from(membersTable);
  const totalClassesResult = await db.select({ count: sql<number>`count(*)::int` }).from(classesTable);
  const activeBookingsResult = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(bookingsTable)
    .where(eq(bookingsTable.status, "confirmed"));

  const yogaCount = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(classesTable)
    .where(eq(classesTable.type, "yoga"));
  const pilatesCount = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(classesTable)
    .where(eq(classesTable.type, "pilates"));
  const privateCount = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(classesTable)
    .where(eq(classesTable.type, "private"));

  res.json({
    totalMembers: totalMembersResult[0]?.count ?? 0,
    totalClasses: totalClassesResult[0]?.count ?? 0,
    activeBookings: activeBookingsResult[0]?.count ?? 0,
    classBreakdown: {
      yoga: yogaCount[0]?.count ?? 0,
      pilates: pilatesCount[0]?.count ?? 0,
      private: privateCount[0]?.count ?? 0,
    },
  });
});

router.get("/stats/upcoming", async (req, res) => {
  const memberId = req.session?.memberId;
  const now = new Date();
  const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const upcomingClasses = await db
    .select()
    .from(classesTable)
    .where(and(gte(classesTable.scheduledAt, now), sql`${classesTable.scheduledAt} <= ${weekFromNow}`));

  const result = await Promise.all(
    upcomingClasses.map(async (c) => {
      const enrollments = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(bookingsTable)
        .where(and(eq(bookingsTable.classId, c.id), eq(bookingsTable.status, "confirmed")));
      const currentEnrollment = enrollments[0]?.count ?? 0;

      let isBooked = false;
      if (memberId) {
        const existingBooking = await db
          .select()
          .from(bookingsTable)
          .where(and(eq(bookingsTable.memberId, memberId), eq(bookingsTable.classId, c.id), eq(bookingsTable.status, "confirmed")))
          .limit(1);
        isBooked = existingBooking.length > 0;
      }

      return {
        id: c.id,
        title: c.title,
        type: c.type,
        instructorName: c.instructorName,
        scheduledAt: c.scheduledAt.toISOString(),
        durationMinutes: c.durationMinutes,
        availableSpots: Math.max(0, c.maxCapacity - currentEnrollment),
        priceInCents: c.priceInCents,
        isBooked,
        imageUrl: c.imageUrl ?? undefined,
      };
    }),
  );

  res.json(result);
});

export default router;
