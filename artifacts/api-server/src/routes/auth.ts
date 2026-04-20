import { Router } from "express";
import bcrypt from "bcryptjs";
import { db, membersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

declare module "express-session" {
  interface SessionData {
    memberId?: number;
  }
}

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

router.post("/auth/register", async (req, res) => {
  const { firstName, lastName, email, password, phone } = req.body;
  if (!firstName || !lastName || !email || !password) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }
  const existing = await db.select().from(membersTable).where(eq(membersTable.email, email)).limit(1);
  if (existing.length > 0) {
    res.status(409).json({ error: "Email already registered" });
    return;
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const [member] = await db
    .insert(membersTable)
    .values({ firstName, lastName, email, passwordHash, phone: phone ?? null })
    .returning();
  req.session.memberId = member.id;
  res.status(201).json({ member: formatMember(member), message: "Welcome to CALMA BG!" });
});

router.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ error: "Missing credentials" });
    return;
  }
  const [member] = await db.select().from(membersTable).where(eq(membersTable.email, email)).limit(1);
  if (!member) {
    res.status(401).json({ error: "Invalid email or password" });
    return;
  }
  const valid = await bcrypt.compare(password, member.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Invalid email or password" });
    return;
  }
  req.session.memberId = member.id;
  res.json({ member: formatMember(member), message: "Welcome back!" });
});

router.post("/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ message: "Logged out successfully" });
  });
});

router.get("/auth/me", async (req, res) => {
  if (!req.session.memberId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const [member] = await db.select().from(membersTable).where(eq(membersTable.id, req.session.memberId)).limit(1);
  if (!member) {
    res.status(401).json({ error: "Member not found" });
    return;
  }
  res.json(formatMember(member));
});

export { formatMember };
export default router;
