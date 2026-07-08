import { NextRequest } from "next/server";
import { db, contactMessages } from "@/lib/db";
import { rateLimit } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Store a contact-form submission. No account needed; per-IP rate limited to
// keep the form from being used as a spam relay.
export async function POST(req: NextRequest) {
  const limited = await rateLimit(req, { route: "contact", perIp: 5, windowSec: 60 });
  if (!limited.ok) return json({ error: "rate_limited", message: "Please wait a moment before sending again." }, 429);

  const body = (await req.json().catch(() => ({}))) as {
    name?: string;
    email?: string;
    message?: string;
  };
  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!name || name.length > 80) return json({ error: "bad_name", message: "Please enter your name." }, 400);
  if (!EMAIL_RE.test(email) || email.length > 120) {
    return json({ error: "bad_email", message: "Please enter a valid email." }, 400);
  }
  if (message.length < 2 || message.length > 2000) {
    return json({ error: "bad_message", message: "Please write a short message." }, 400);
  }

  await db.insert(contactMessages).values({ name, email, message });
  return json({ ok: true });
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
