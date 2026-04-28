import { Router } from "express";
import { db, classesTable, membersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { formatClass } from "./classes";

const router = Router();

async function requireAdmin(req: any, res: any): Promise<boolean> {
  const memberId = req.session?.memberId;
  if (!memberId) {
    res.status(401).json({ error: "Not authenticated" });
    return false;
  }
  const [member] = await db.select().from(membersTable).where(eq(membersTable.id, memberId)).limit(1);
  if (!member?.isAdmin) {
    res.status(403).json({ error: "Admin access required" });
    return false;
  }
  return true;
}

router.post("/admin/classes", async (req, res) => {
  if (!(await requireAdmin(req, res))) return;

  const {
    title,
    type,
    description,
    instructorName,
    durationMinutes,
    maxCapacity,
    priceInCents,
    scheduledAt,
    level,
    imageUrl,
    videoUrl,
  } = req.body;

  if (!title || !type || !description || !instructorName || !scheduledAt || !level) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const [newClass] = await db
    .insert(classesTable)
    .values({
      title,
      type,
      description,
      instructorName,
      durationMinutes: Number(durationMinutes) || 60,
      maxCapacity: Number(maxCapacity) || 10,
      priceInCents: Number(priceInCents) || 0,
      scheduledAt: new Date(scheduledAt),
      level,
      imageUrl: imageUrl || null,
      videoUrl: videoUrl || null,
    })
    .returning();

  res.status(201).json(formatClass(newClass));
});

export default router;
