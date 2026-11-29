import { and, desc, eq } from "drizzle-orm";
import { db } from "../../../shared/db/client.js";
import { verificationCodes } from "../../../shared/db/schema.js";

export async function saveCode(
  email: string,
  purpose: string,
  codeHash: string,
  expiresAt: Date,
): Promise<void> {
  await db.insert(verificationCodes).values({ email, purpose, codeHash, expiresAt });
}

export async function findLatestCode(email: string, purpose: string) {
  const rows = await db
    .select({ createdAt: verificationCodes.createdAt })
    .from(verificationCodes)
    .where(and(eq(verificationCodes.email, email), eq(verificationCodes.purpose, purpose)))
    .orderBy(desc(verificationCodes.createdAt))
    .limit(1);

  return rows[0] ?? null;
}