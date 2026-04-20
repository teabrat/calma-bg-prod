import { Router } from "express";
import { db, membersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

function formatMember(m: typeof membersTable.$inferSelect) {
  return {
    id: m.id,
    firstName: m.firstName,
    lastName: m.lastName,
    email: m.email,
    phone: m.phone ?? undefined,
    avatarUrl: m.avatarUrl ?? undefined,
    membershipType: m.membershipType,
    createdAt: m.createdAt.toISOString(),
  };
}

router.get("/members/profile", async (req, res) => {
  if (!req.session?.memberId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const [member] = await db.select().from(membersTable).where(eq(membersTable.id, req.session.memberId)).limit(1);
  if (!member) {
    res.status(404).json({ error: "Member not found" });
    return;
  }
  res.json(formatMember(member));
});

router.patch("/members/profile", async (req, res) => {
  if (!req.session?.memberId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const { firstName, lastName, phone, avatarUrl } = req.body;
  const updates: Partial<typeof membersTable.$inferInsert> = {};
  if (firstName !== undefined) updates.firstName = firstName;
  if (lastName !== undefined) updates.lastName = lastName;
  if (phone !== undefined) updates.phone = phone;
  if (avatarUrl !== undefined) updates.avatarUrl = avatarUrl;

  const [updated] = await db
    .update(membersTable)
    .set(updates)
    .where(eq(membersTable.id, req.session.memberId))
    .returning();
  res.json(formatMember(updated));
});

export default router;
