import { NextRequest } from "next/server";
import { getPlayer } from "@/lib/session";
import { requireCase } from "@/content/cases";
import { canPlayCase } from "@/lib/entitlement";
import { getRun, loadRoomState } from "@/lib/game/state";
import { getRunFlags } from "@/lib/game/run";
import { finalizeTurn } from "@/lib/game/turn";
import { toPublicCase, suspectVisible } from "@/lib/game/public";
import { buildMessages, resolveStrategy } from "@/lib/ai/suspect";
import { streamChat } from "@/lib/ai/provider";
import { award } from "@/lib/game/achievements";
import { rateLimit } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Player question -> suspect reply streamed over SSE, then a final event frame
// with the judge's extracted facts and the refreshed public case.
export async function POST(req: NextRequest) {
  const player = await getPlayer();
  const body = await req.json().catch(() => ({}));
  const { runId, suspectKey, text } = body as {
    runId?: string;
    suspectKey?: string;
    text?: string;
  };

  if (!runId || !suspectKey || !text?.trim()) {
    return json({ error: "bad_request" }, 400);
  }

  // Burst protection on the LLM route, per user and per IP.
  const limited = await rateLimit(req, {
    route: "interrogate",
    userId: player.id,
    perUser: 12,
    perIp: 20,
    windowSec: 60,
  });
  if (!limited.ok) return json({ error: "rate_limited" }, 429);

  const run = await getRun(runId);
  if (!run || run.userId !== player.id) return json({ error: "not_found" }, 404);
  if (run.status !== "open") return json({ error: "run_closed" }, 409);

  const gate = await canPlayCase(player.id, run.caseSlug);
  if (!gate.allowed) return json({ error: gate.reason ?? "forbidden" }, 403);

  if (run.tapeUsed >= run.tapeBudget) return json({ error: "no_tape" }, 409);

  const caseContent = requireCase(run.caseSlug);
  const suspect = caseContent.suspects[suspectKey];
  if (!suspect) return json({ error: "no_suspect" }, 400);

  const runFlags = await getRunFlags(runId);
  // Suspects nobody has named yet cannot be questioned.
  if (!suspectVisible(caseContent, suspectKey, runFlags)) {
    return json({ error: "no_suspect" }, 400);
  }

  const room = await loadRoomState(runId, suspectKey);

  // The suspect's strategy is a pure function of the facts on the record:
  // their own slips and everyone else's (co-op leverage included).
  const strategy = resolveStrategy(suspect, runFlags);

  const messages = buildMessages(
    suspect,
    strategy,
    room.memorySummary,
    room.recentTurns,
    text,
  );

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: string, data: unknown) => {
        controller.enqueue(
          encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`),
        );
      };
      let reply = "";
      // Some replies open with a leaked status tag like "[Composure: 62/100]".
      // Buffer the first few chars, strip any leading bracketed tag, then
      // stream normally.
      const TAG = /^\s*\[[^\]]{0,60}\]\s*/;
      let head = "";
      let headSent = false;
      try {
        for await (const delta of streamChat(messages, { maxTokens: 420 })) {
          reply += delta;
          if (headSent) {
            send("delta", { t: delta });
            continue;
          }
          head += delta;
          const trimmed = head.trimStart();
          if (trimmed && !trimmed.startsWith("[")) {
            // No tag: flush immediately, zero perceptible latency.
            send("delta", { t: head });
            headSent = true;
          } else if (head.includes("]") || head.length >= 80) {
            // Tag closed (or given up): strip it and flush the rest.
            send("delta", { t: head.replace(TAG, "") });
            headSent = true;
          }
        }
        if (!headSent && head) send("delta", { t: head.replace(TAG, "") });
        reply = reply.replace(TAG, "");

        // Judge on the finished reply, commit, emit the final frame.
        const result = await finalizeTurn({
          caseContent,
          runId,
          suspectKey,
          playerText: text,
          reply,
          priorClaims: room.claims,
          tapeUsed: run.tapeUsed,
          tapeBudget: run.tapeBudget,
          userId: player.id,
        });

        // Refresh discovery: a fact on the record may have revealed findings
        // or opened a named suspect.
        const flagsAfter = await getRunFlags(runId);
        const pub = toPublicCase(caseContent, { unlockedFlags: flagsAfter });

        // A hidden suspect just got named into the room?
        const openedSomeone = Object.values(caseContent.suspects).some(
          (s) =>
            s.hiddenUntil && !runFlags.has(s.hiddenUntil) && flagsAfter.has(s.hiddenUntil),
        );
        if (openedSomeone) await award(player.id, "found_them").catch(() => {});

        send("final", {
          tape: result.tape,
          tapeBudget: result.tapeBudget,
          newKeys: result.newKeys,
          struck: result.struck,
          judgeNote: result.judgeNote ?? null,
          case: pub,
        });
      } catch (err) {
        send("error", { message: err instanceof Error ? err.message : "stream_error" });
      } finally {
        controller.enqueue(encoder.encode(`event: done\ndata: {}\n\n`));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
