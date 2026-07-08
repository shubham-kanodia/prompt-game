import { NextRequest } from "next/server";
import { getPlayer } from "@/lib/session";
import { getCase } from "@/content/cases";
import { canPlayCase, hasEntitlement } from "@/lib/entitlement";
import { and, desc, eq } from "drizzle-orm";
import { db, caseRuns } from "@/lib/db";
import { getOrCreateRun, getRunFlags } from "@/lib/game/run";
import { toPublicCase } from "@/lib/game/public";
import { nextCaseMeta } from "@/content/cases/manifest";
import { clientIp, checkAttemptQuota, recordAttempt } from "@/lib/limits";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Start (or resume) a run and return everything the room UI needs — no secrets.
export async function POST(req: NextRequest) {
  const player = await getPlayer();
  const { slug, solo } = (await req.json().catch(() => ({}))) as {
    slug?: string;
    solo?: boolean;
  };
  if (!slug) return json({ error: "bad_request" }, 400);

  const gate = await canPlayCase(player.id, slug);
  if (!gate.allowed) return json({ error: gate.reason ?? "forbidden" }, 403);

  const caseContent = getCase(slug);
  if (!caseContent) return json({ error: "not_authored" }, 404);

  // Daily attempt quota. Resuming an already-open run is always free; only a
  // brand-new attempt is charged, and it is charged against both the user and
  // the client IP. Free players get one a day, paid players five.
  const paid = await hasEntitlement(player.id);
  const ip = clientIp(req);
  const latest = await db.query.caseRuns.findFirst({
    where: and(eq(caseRuns.userId, player.id), eq(caseRuns.caseSlug, slug)),
    orderBy: [desc(caseRuns.attempt)],
  });
  const willCreate = !latest || latest.status !== "open";
  if (willCreate) {
    const quota = await checkAttemptQuota({ userId: player.id, ip, paid });
    if (!quota.allowed) return json({ error: "daily_limit", upsell: !paid }, 403);
  }

  const { run, created } = await getOrCreateRun(player.id, caseContent, { solo, paid });
  if (created) await recordAttempt({ userId: player.id, ip });

  const flags = await getRunFlags(run.id);
  const pub = toPublicCase(caseContent, { unlockedFlags: flags });
  const next = nextCaseMeta(slug);

  return json({
    runId: run.id,
    // Whether this call started a fresh run (vs. resumed an open one) — lets the
    // client distinguish a real "game_start" from a resume in analytics.
    created,
    tapeUsed: run.tapeUsed,
    tapeBudget: run.tapeBudget,
    status: run.status,
    case: pub,
    nextCase: next
      ? { slug: next.slug, title: next.title, hook: next.hook, free: next.isFree }
      : null,
  });
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
