import { z } from "zod";

export const checkEmailSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address."),
});

export type CheckEmailBody = z.infer<typeof checkEmailSchema>;