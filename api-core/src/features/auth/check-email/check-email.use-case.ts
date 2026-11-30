import { findAccountByEmail } from "./check-email.data.js";

export interface CheckEmailInput {
  email: string;
}

export type CheckEmailResult =
  | { exists: false; signInMethod: null }
  | { exists: true; signInMethod: "password" | "google" };

export async function checkEmail(input: CheckEmailInput): Promise<CheckEmailResult> {
  const account = await findAccountByEmail(input.email);

  if (!account) {
    return { exists: false, signInMethod: null };
  }

 
  const signInMethod = account.passwordHash ? "password" : "google";

  return { exists: true, signInMethod };
}