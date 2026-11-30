import { Router } from "express";
import { setSessionCookie } from "../../../shared/auth/session-cookie.js";
import { DomainError } from "../../../shared/errors.js";
import { registerSchema } from "./register.schema.js";
import { register } from "./register.use-case.js";

export const registerRoute = Router();

registerRoute.post("/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new DomainError(
      "VALIDATION_ERROR",
      parsed.error.issues[0]?.message ?? "Invalid input.",
    );
  }

  const result = await register(parsed.data);

  setSessionCookie(res, result.token);
  res.status(201).json({ user: result.user });
});