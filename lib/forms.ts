/**
 * Small, dependency-free validation helpers for the site's forms.
 * Shared by the API routes and the client components.
 */

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isEmail(value: unknown): value is string {
  return typeof value === "string" && value.length <= 254 && EMAIL_PATTERN.test(value.trim());
}

export function cleanText(value: unknown, max = 5000): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
}

export interface FieldError {
  field: string;
  message: string;
}

export function validateContact(input: {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  message?: unknown;
}): FieldError[] {
  const errors: FieldError[] = [];
  const name = cleanText(input.name, 120);
  const message = cleanText(input.message, 5000);
  if (name.length < 2) errors.push({ field: "name", message: "Please enter your name." });
  if (!isEmail(input.email)) errors.push({ field: "email", message: "Please enter a valid email address." });
  if (message.length < 10) errors.push({ field: "message", message: "Please write at least 10 characters." });
  if (message.length > 5000) errors.push({ field: "message", message: "Message is too long." });
  return errors;
}

/** Best-effort in-memory rate limit (per instance). */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) return false;
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 500) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  }
  return true;
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
}
