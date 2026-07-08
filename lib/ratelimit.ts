import "server-only";
import { NextRequest } from "next/server";
import { and, eq, sql } from "drizzle-orm";
import { db, rateLimits } from "@/lib/db";
import { clientIp } from "@/lib/limits";

// A small database-backed fixed-window rate limiter. Serverless instances do not
// share memory, so the window counter lives in Postgres. Each call aligns the
// current time to a window, upserts a +1 counter, and blocks once the count
// exceeds the limit. Stale windows are simply never read again.
export interface RateResult {
  ok: boolean;
  remaining: number;
}

async function hit(key: string, limit: number, windowSec: number): Promise<RateResult> {
  const now = Math.floor(Date.now() / 1000);
  const windowStart = now - (now % windowSec);
  const [row] = await db
    .insert(rateLimits)
    .values({ key, windowStart, count: 1 })
    .onConflictDoUpdate({
      target: [rateLimits.key, rateLimits.windowStart],
      set: { count: sql`${rateLimits.count} + 1` },
    })
    .returning();
  const count = row?.count ?? 1;
  return { ok: count <= limit, remaining: Math.max(0, limit - count) };
}

/** Enforce a per-user and per-IP fixed-window limit for a route. Returns ok:false
 *  if either subject is over its limit this window. */
export async function rateLimit(
  req: NextRequest,
  opts: {
    route: string;
    userId?: string | null;
    perUser?: number;
    perIp: number;
    windowSec?: number;
  },
): Promise<{ ok: boolean; reason?: "rate_limited" }> {
  const windowSec = opts.windowSec ?? 60;
  const ip = clientIp(req);
  const checks: Promise<RateResult>[] = [
    hit(`ip:${opts.route}:${ip}`, opts.perIp, windowSec),
  ];
  if (opts.userId && opts.perUser) {
    checks.push(hit(`user:${opts.route}:${opts.userId}`, opts.perUser, windowSec));
  }
  const results = await Promise.all(checks);
  if (results.some((r) => !r.ok)) return { ok: false, reason: "rate_limited" };
  return { ok: true };
}
