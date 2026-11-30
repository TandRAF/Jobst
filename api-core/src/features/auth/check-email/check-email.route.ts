import { Router } from "express";
import { DomainError } from "../../../shared/errors.js";
import { checkEmailSchema } from "./check-email.schema.js";
import { checkEmail } from "./check-email.use-case.js";

export const checkEmailRoute = Router();

checkEmailRoute.post("/email", async (req, res) => {
  const parsed = checkEmailSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new DomainError(
      "VALIDATION_ERROR",
      parsed.error.issues[0]?.message ?? "Invalid input.",
    );
  }

  const result = await checkEmail(parsed.data);
  res.json(result);
});