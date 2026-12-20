import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { cleanText, clientIp, rateLimit, validateContact } from "@/lib/forms";

export const runtime = "nodejs";

const DATA_DIR = path.join(process.cwd(), ".data");

async function deliver(entry: Record<string, string>) {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL } = process.env;
  if (RESEND_API_KEY && CONTACT_TO_EMAIL) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: "Voltix Contact <onboarding@resend.dev>",
        to: [CONTACT_TO_EMAIL],
        reply_to: entry.email,
        subject: `[Voltix] ${entry.topic || "New message"} from ${entry.name}`,
        text: `${entry.name} <${entry.email}>\nTopic: ${entry.topic || "General"}\n\n${entry.message}`,
      }),
    });
    if (!response.ok) throw new Error(`Email provider responded ${response.status}`);
    return;
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.appendFile(path.join(DATA_DIR, "contact.ndjson"), `${JSON.stringify(entry)}\n`, "utf8");
}

export async function POST(request: Request) {
  if (!rateLimit(`contact:${clientIp(request)}`)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again later." }, { status: 429 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (cleanText(payload.website, 200)) return NextResponse.json({ ok: true });

  const errors = validateContact(payload);
  if (errors.length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const entry = {
    name: cleanText(payload.name, 120),
    email: cleanText(payload.email, 254),
    topic: cleanText(payload.topic, 80),
    message: cleanText(payload.message, 5000),
    at: new Date().toISOString(),
  };

  try {
    await deliver(entry);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "We could not send your message. Please email us directly." },
      { status: 503 },
    );
  }
}
