import { eq } from "drizzle-orm";
import { db } from "../../../shared/db/client.js";
import { users } from "../../../shared/db/schema.js";

export async function findAccountByEmail(email: string) {
  const [row] = await db
    .select({ passwordHash: users.passwordHash, googleId: users.googleId })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  return row ?? null;
}