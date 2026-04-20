import { Router } from "express";
import { db, classesTable, bookingsTable } from "@workspace/db";
import { eq, and, sql } from "drizzle-orm";

const router = Router();

function formatClass(c: typeof classesTable.$inferSelect, enrollment: number) {
  return {
    id: c.id,
    title: c.title,
    type: c.type,
    description: c.description,
    instructorName: c.instructorName,
    instructorAvatarUrl: c.instructorAvatarUrl ?? undefined,
    imageUrl: c.imageUrl ?? undefined,
    durationMinutes: c.durationMinutes,
    maxCapacity: c.maxCapacity,
    currentEnrollment: enrollment,
    priceInCents: c.priceInCents,
    scheduledAt: c.scheduledAt.toISOString(),
    level: c.level,
    tags: [],
  };
}

router.get("/classes", async (req, res) => {
  const { type, instructorId } = req.query;
  let query = db.select().from(classesTable);
  const allClasses = await query;

  const filteredClasses = allClasses.filter((c) => {
    if (type && c.type !== type) return false;
    return true;
  });

  const result = await Promise.all(
    filteredClasses.map(async (c) => {
      const enrollments = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(bookingsTable)
        .where(and(eq(bookingsTable.classId, c.id), eq(bookingsTable.status, "confirmed")));
      return formatClass(c, enrollments[0]?.count ?? 0);
    }),
  );

  res.json(result);
});

router.get("/classes/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }
  const [classRow] = await db.select().from(classesTable).where(eq(classesTable.id, id)).limit(1);
  if (!classRow) {
    res.status(404).json({ error: "Class not found" });
    return;
  }
  const enrollments = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(bookingsTable)
    .where(and(eq(bookingsTable.classId, id), eq(bookingsTable.status, "confirmed")));
  res.json(formatClass(classRow, enrollments[0]?.count ?? 0));
});

router.post("/classes", async (req, res) => {
  const { title, type, description, instructorName, durationMinutes, maxCapacity, priceInCents, scheduledAt, level } = req.body;
  const [newClass] = await db
    .insert(classesTable)
    .values({
      title,
      type,
      description,
      instructorName,
      durationMinutes,
      maxCapacity,
      priceInCents,
      scheduledAt: new Date(scheduledAt),
      level,
    })
    .returning();
  res.status(201).json(formatClass(newClass, 0));
});

export { formatClass };
export default router;
