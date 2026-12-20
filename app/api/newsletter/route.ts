import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { cleanText, clientIp, isEmail, rateLimit } from "@/lib/forms";

export const runtime = "nodejs";

const DATA_DIR = path.join(process.cwd(), ".data");

async function persist(entry: Record<string, unknown>) {
  if (process.env.NEWSLETTER_WEBHOOK_URL) {
    const response = await fetch(process.env.NEWSLETTER_WEBHOOK_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(entry),
    });
    if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
    return;
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.appendFile(path.join(DATA_DIR, "newsletter.ndjson"), `${JSON.stringify(entry)}\n`, "utf8");
}

export async function POST(request: Request) {
  if (!rateLimit(`newsletter:${clientIp(request)}`)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again later." }, { status: 429 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept obvious bots.
  if (cleanText(payload.website, 200)) return NextResponse.json({ ok: true });

  if (!isEmail(payload.email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });
  }

  try {
    await persist({ email: payload.email.trim().toLowerCase(), at: new Date().toISOString() });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Signup is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }
}
