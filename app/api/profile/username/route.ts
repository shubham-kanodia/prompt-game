import { NextRequest } from "next/server";
import { getPlayer } from "@/lib/session";
import { setUsername } from "@/lib/username";
import { rateLimit } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Change the signed-in player's leaderboard handle.
export async function PATCH(req: NextRequest) {
  const player = await getPlayer();
  if (player.isAnonymous) return json({ error: "sign_in_required" }, 401);

  const limited = await rateLimit(req, {
    route: "username",
    userId: player.id,
    perUser: 8,
    perIp: 12,
    windowSec: 60,
  });
  if (!limited.ok) return json({ error: "rate_limited" }, 429);

  const body = (await req.json().catch(() => ({}))) as { username?: string };
  const desired = (body.username ?? "").trim();
  if (!desired) return json({ error: "bad_request", message: "Enter a name." }, 400);

  const result = await setUsername(player.id, desired);
  if (!result.ok) {
    return json({ error: "rejected", message: result.reason }, result.conflict ? 409 : 400);
  }
  return json({ username: result.username });
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
