import { generateCode, hashCode } from "../../../shared/lib/crypto.js";
import { findLatestCode, saveCode } from "./request-code.data.js";

const CODE_TTL_MINUTES = 10;
const RESEND_COOLDOWN_SECONDS = 60;

export interface RequestCodeInput {
  email: string;
  purpose: "signup" | "login";
}

export async function requestCode(input: RequestCodeInput) {
  const latest = await findLatestCode(input.email, input.purpose);

  if (latest) {
    const elapsedSeconds = (Date.now() - latest.createdAt.getTime()) / 1000;
    if (elapsedSeconds < RESEND_COOLDOWN_SECONDS) {
      const wait = Math.ceil(RESEND_COOLDOWN_SECONDS - elapsedSeconds);
      throw new Error(`Please wait ${wait} seconds before requesting another code.`);
    }
  }

  const code = generateCode();
  const expiresAt = new Date(Date.now() + CODE_TTL_MINUTES * 60_000);

  await saveCode(input.email, input.purpose, hashCode(code), expiresAt);
  await sendVerificationCode(input.email, code);

  return { resendAvailableInSeconds: RESEND_COOLDOWN_SECONDS };
}

function sendVerificationCode(email: string, code: string) {
    throw new Error("Function not implemented.");
}
