import { Router } from "express";
import { db, bookingsTable, classesTable } from "@workspace/db";
import { eq, and, sql } from "drizzle-orm";
import { formatClass } from "./classes";

const router = Router();

function requireAuth(req: any, res: any): number | null {
  if (!req.session?.memberId) {
    res.status(401).json({ error: "Not authenticated" });
    return null;
  }
  return req.session.memberId;
}

router.get("/bookings", async (req, res) => {
  const memberId = requireAuth(req, res);
  if (!memberId) return;

  const bookings = await db.select().from(bookingsTable).where(eq(bookingsTable.memberId, memberId));

  const result = await Promise.all(
    bookings.map(async (b) => {
      const [classRow] = await db.select().from(classesTable).where(eq(classesTable.id, b.classId)).limit(1);
      const enrollments = classRow
        ? await db
            .select({ count: sql<number>`count(*)::int` })
            .from(bookingsTable)
            .where(and(eq(bookingsTable.classId, classRow.id), eq(bookingsTable.status, "confirmed")))
        : [{ count: 0 }];
      return {
        id: b.id,
        memberId: b.memberId,
        classId: b.classId,
        status: b.status,
        bookedAt: b.bookedAt.toISOString(),
        class: classRow ? formatClass(classRow, enrollments[0]?.count ?? 0) : undefined,
      };
    }),
  );

  res.json(result);
});

router.post("/bookings", async (req, res) => {
  const memberId = requireAuth(req, res);
  if (!memberId) return;

  const { classId } = req.body;
  if (!classId) {
    res.status(400).json({ error: "classId is required" });
    return;
  }

  const [classRow] = await db.select().from(classesTable).where(eq(classesTable.id, classId)).limit(1);
  if (!classRow) {
    res.status(404).json({ error: "Class not found" });
    return;
  }

  const existing = await db
    .select()
    .from(bookingsTable)
    .where(and(eq(bookingsTable.memberId, memberId), eq(bookingsTable.classId, classId), eq(bookingsTable.status, "confirmed")))
    .limit(1);

  if (existing.length > 0) {
    res.status(409).json({ error: "You have already booked this class" });
    return;
  }

  const enrollments = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(bookingsTable)
    .where(and(eq(bookingsTable.classId, classId), eq(bookingsTable.status, "confirmed")));

  if ((enrollments[0]?.count ?? 0) >= classRow.maxCapacity) {
    res.status(409).json({ error: "Class is full" });
    return;
  }

  const [booking] = await db.insert(bookingsTable).values({ memberId, classId, status: "confirmed" }).returning();

  res.status(201).json({
    id: booking.id,
    memberId: booking.memberId,
    classId: booking.classId,
    status: booking.status,
    bookedAt: booking.bookedAt.toISOString(),
    class: formatClass(classRow, (enrollments[0]?.count ?? 0) + 1),
  });
});

router.delete("/bookings/:id", async (req, res) => {
  const memberId = requireAuth(req, res);
  if (!memberId) return;

  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid booking ID" });
    return;
  }

  const [booking] = await db
    .select()
    .from(bookingsTable)
    .where(and(eq(bookingsTable.id, id), eq(bookingsTable.memberId, memberId)))
    .limit(1);

  if (!booking) {
    res.status(404).json({ error: "Booking not found" });
    return;
  }

  await db.update(bookingsTable).set({ status: "cancelled" }).where(eq(bookingsTable.id, id));

  res.json({ message: "Booking cancelled successfully" });
});

export default router;
