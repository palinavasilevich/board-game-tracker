import { z } from "zod";

/** Emails are stored and compared in lowercase so "Foo@x.com" and "foo@x.com" are one account. */
export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, { error: "Email is required" })
  .pipe(z.email({ error: "Invalid email address" }));
