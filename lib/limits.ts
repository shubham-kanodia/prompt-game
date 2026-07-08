import "server-only";
import { NextRequest } from "next/server";
import { and, eq, sql } from "drizzle-orm";
import { db, dailyUsage } from "@/lib/db";

// Daily attempt caps. Free players get one interrogation attempt per day; paid
// players get five and double the questions per attempt. The cap is enforced
// against BOTH the user id and the client IP, so clearing the anon cookie does
// not hand out more free attempts. Counters reset as the UTC day rolls over.
export const FREE_DAILY_ATTEMPTS = 1;
export const PAID_DAILY_ATTEMPTS = 5;

/** Best-effort client IP from the standard proxy headers. */
export function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

/** UTC day string (YYYY-MM-DD) for the usage key. */
function today(): string {
  return new Date().toISOString().slice(0, 10);
}

async function attemptsFor(subjectType: "user" | "ip", subject: string): Promise<number> {
  const row = await db.query.dailyUsage.findFirst({
    where: and(
      eq(dailyUsage.subjectType, subjectType),
      eq(dailyUsage.subject, subject),
      eq(dailyUsage.day, today()),
    ),
  });
  return row?.attempts ?? 0;
}

/** Would a new attempt be within the daily cap? Checks the per-user cap always,
 *  and additionally caps free players by IP so clearing the anon cookie does not
 *  hand out more free attempts. The IP cap is NOT applied to paid players, so
 *  several paying detectives behind one office IP are not blocked. Does not
 *  mutate anything. */
export async function checkAttemptQuota(opts: {
  userId: string;
  ip: string;
  paid: boolean;
}): Promise<{ allowed: boolean; reason?: "daily_limit" }> {
  const userCap = opts.paid ? PAID_DAILY_ATTEMPTS : FREE_DAILY_ATTEMPTS;
  const userUsed = await attemptsFor("user", opts.userId);
  if (userUsed >= userCap) return { allowed: false, reason: "daily_limit" };

  if (!opts.paid) {
    const ipUsed = await attemptsFor("ip", opts.ip);
    if (ipUsed >= FREE_DAILY_ATTEMPTS) return { allowed: false, reason: "daily_limit" };
  }
  return { allowed: true };
}

/** Record one attempt against both the user and the IP for today. */
export async function recordAttempt(opts: { userId: string; ip: string }): Promise<void> {
  const day = today();
  const bump = (subjectType: "user" | "ip", subject: string) =>
    db
      .insert(dailyUsage)
      .values({ subjectType, subject, day, attempts: 1 })
      .onConflictDoUpdate({
        target: [dailyUsage.subjectType, dailyUsage.subject, dailyUsage.day],
        set: { attempts: sql`${dailyUsage.attempts} + 1` },
      });
  await Promise.all([bump("user", opts.userId), bump("ip", opts.ip)]);
}
