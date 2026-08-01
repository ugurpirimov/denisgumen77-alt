import { eq } from "drizzle-orm";
import { getChatGPTUser } from "../../chatgpt-auth";
import { getDb } from "../../../db";
import { profiles, users } from "../../../db/schema";

const allowedRoles = ["client", "artist", "studio"] as const;
type PublicRole = (typeof allowedRoles)[number];

export async function GET() {
  const identity = await getChatGPTUser();
  if (!identity) return Response.json({ error: "Требуется вход" }, { status: 401 });

  const db = getDb();
  const account = await db.query.users.findFirst({ where: eq(users.identity, `chatgpt:${identity.email.toLowerCase()}`) });
  if (!account) return Response.json({ registered: false, user: null });

  const profile = await db.query.profiles.findFirst({ where: eq(profiles.userId, account.id) });
  return Response.json({ registered: true, user: { role: account.role, profile } });
}

export async function POST(request: Request) {
  const identity = await getChatGPTUser();
  if (!identity) return Response.json({ error: "Требуется вход" }, { status: 401 });

  const body = await request.json().catch(() => null) as { displayName?: unknown; role?: unknown; city?: unknown } | null;
  const displayName = typeof body?.displayName === "string" ? body.displayName.trim().slice(0, 80) : "";
  const city = typeof body?.city === "string" ? body.city.trim().slice(0, 80) : "";
  const role = body?.role as PublicRole;

  if (!displayName || !allowedRoles.includes(role)) {
    return Response.json({ error: "Проверьте имя и выбранную роль" }, { status: 400 });
  }

  const db = getDb();
  const now = new Date();
  const externalIdentity = `chatgpt:${identity.email.toLowerCase()}`;
  let account = await db.query.users.findFirst({ where: eq(users.identity, externalIdentity) });

  if (!account) {
    account = {
      id: crypto.randomUUID(),
      identity: externalIdentity,
      email: identity.email.toLowerCase(),
      role,
      status: "active" as const,
      createdAt: now,
      updatedAt: now,
    };
    await db.insert(users).values(account);
  } else if (account.role === "client") {
    await db.update(users).set({ role, updatedAt: now }).where(eq(users.id, account.id));
    account = { ...account, role };
  }

  const existingProfile = await db.query.profiles.findFirst({ where: eq(profiles.userId, account.id) });
  if (existingProfile) {
    await db.update(profiles).set({ displayName, city, updatedAt: now }).where(eq(profiles.id, existingProfile.id));
  } else {
    await db.insert(profiles).values({
      id: crypto.randomUUID(), userId: account.id, displayName, city, bio: "", theme: "dark", createdAt: now, updatedAt: now,
    });
  }

  return Response.json({ ok: true, user: { role: account.role, displayName, city } }, { status: 201 });
}
