import { eq } from "drizzle-orm";
import { db } from "../../../shared/db/client.js";
import { users } from "../../../shared/db/schema.js";

export async function findUserByEmail(email: string) {
  const [row] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  return row ?? null;
}

export async function insertUser(email: string, passwordHash: string) {
  const [row] = await db
    .insert(users)
    .values({ email, passwordHash })
    .returning({ id: users.id, email: users.email });

  if (!row) throw new Error("Failed to create user");
  return row;
}