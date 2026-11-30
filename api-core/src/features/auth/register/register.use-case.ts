import { createSession } from "../../../shared/auth/session-store.js";
import { DomainError } from "../../../shared/errors.js";
import { hashPassword } from "../../../shared/lib/password.js";
import { findUserByEmail, insertUser } from "./register.data.js";

export interface RegisterInput {
  email: string;
  password: string;
}

export async function register(input: RegisterInput) {
  const existing = await findUserByEmail(input.email);
  if (existing) {
    throw new DomainError("EMAIL_TAKEN", "An account with this email already exists.");
  }

  const passwordHash = await hashPassword(input.password);

  let user;
  try {
    user = await insertUser(input.email, passwordHash);
  } catch (err) {
    // Two requests with the same email can both pass the check above.
    // The database's unique constraint rejects the second one (code 23505).
    if ((err as { code?: string }).code === "23505") {
      throw new DomainError("EMAIL_TAKEN", "An account with this email already exists.");
    }
    throw err;
  }

  const token = await createSession(user.id);

  return { token, user: { id: user.id, email: user.email } };
}