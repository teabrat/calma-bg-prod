import { Router } from "express";
import { db, classesTable, userAccessTable, membersTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

function formatClass(c: typeof classesTable.$inferSelect) {
  return {
    id: c.id,
    title: c.title,
    type: c.type,
    description: c.description,
    instructorName: c.instructorName,
    instructorAvatarUrl: c.instructorAvatarUrl ?? undefined,
    imageUrl: c.imageUrl ?? undefined,
    videoUrl: c.videoUrl ?? undefined,
    durationMinutes: c.durationMinutes,
    maxCapacity: c.maxCapacity,
    currentEnrollment: c.spotsFilled,
    priceInCents: c.priceInCents,
    scheduledAt: c.scheduledAt.toISOString(),
    level: c.level,
    tags: [],
  };
}

router.get("/classes", async (req, res) => {
  const { type } = req.query;
  const allClasses = await db.select().from(classesTable);
  const filteredClasses = allClasses.filter((c) => (type ? c.type === type : true));
  res.json(filteredClasses.map((c) => formatClass(c)));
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
  res.json(formatClass(classRow));
});

router.get("/classes/:id/access", async (req, res) => {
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

  const memberId = req.session?.memberId;
  if (!memberId) {
    res.json({
      hasAccess: false,
      reason: "Please sign in to view this content.",
      priceInCents: classRow.priceInCents,
    });
    return;
  }

  const [access] = await db
    .select()
    .from(userAccessTable)
    .where(and(eq(userAccessTable.memberId, memberId), eq(userAccessTable.classId, id)))
    .limit(1);

  if (!access || access.paymentStatus !== "paid") {
    res.json({
      hasAccess: false,
      reason: "Book this session to unlock the on-demand video content.",
      priceInCents: classRow.priceInCents,
    });
    return;
  }

  if (access.expiresAt && access.expiresAt < new Date()) {
    res.json({
      hasAccess: false,
      reason: "Your access to this content has expired.",
      priceInCents: classRow.priceInCents,
    });
    return;
  }

  res.json({
    hasAccess: true,
    videoUrl: classRow.videoUrl ?? undefined,
    priceInCents: classRow.priceInCents,
  });
});

// Legacy endpoint kept for back-compat — now requires admin
router.post("/classes", async (req, res) => {
  const memberId = req.session?.memberId;
  if (!memberId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const [member] = await db.select().from(membersTable).where(eq(membersTable.id, memberId)).limit(1);
  if (!member?.isAdmin) {
    res.status(403).json({ error: "Admin access required" });
    return;
  }
  const { title, type, description, instructorName, durationMinutes, maxCapacity, priceInCents, scheduledAt, level, imageUrl, videoUrl } = req.body;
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
      imageUrl: imageUrl ?? null,
      videoUrl: videoUrl ?? null,
    })
    .returning();
  res.status(201).json(formatClass(newClass));
});

export { formatClass };
export default router;
