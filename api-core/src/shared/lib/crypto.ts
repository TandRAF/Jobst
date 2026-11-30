import { createHmac, randomInt } from "node:crypto";

export function generateCode(): string {
  return randomInt(0, 1_000_000).toString().padStart(6, "0");
}

export function hashCode(code: string): string {
  const pepper = process.env.CODE_PEPPER;
  if (!pepper) throw new Error("CODE_PEPPER is not set");
  return createHmac("sha256", pepper).update(code).digest("hex");
}