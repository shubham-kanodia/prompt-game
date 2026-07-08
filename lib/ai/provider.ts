// OpenRouter provider. Two call shapes (DOCS §4.2):
//   streamChat()  — suspect reply, streamed token-by-token over SSE
//   completeJson() — judge verdict, temperature 0, small token cap, JSON only
// Model id comes from AI_MODEL (default anthropic/claude-haiku-4.5).

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

function apiKey(): string {
  const k = process.env.OPENROUTER_API_KEY;
  if (!k) throw new Error("OPENROUTER_API_KEY is not set");
  return k;
}

export function model(): string {
  return process.env.AI_MODEL ?? "anthropic/claude-haiku-4.5";
}

const commonHeaders = () => ({
  Authorization: `Bearer ${apiKey()}`,
  "Content-Type": "application/json",
  "HTTP-Referer": process.env.AUTH_URL ?? "http://localhost:3000",
  "X-Title": "CRACKED",
});

/** Stream a chat completion, yielding text deltas as they arrive. */
export async function* streamChat(
  messages: ChatMessage[],
  opts: { maxTokens?: number; temperature?: number } = {},
): AsyncGenerator<string, void, unknown> {
  const res = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: commonHeaders(),
    body: JSON.stringify({
      model: model(),
      messages,
      stream: true,
      max_tokens: opts.maxTokens ?? 220,
      temperature: opts.temperature ?? 0.8,
    }),
  });

  if (!res.ok || !res.body) {
    const body = await res.text().catch(() => "");
    throw new Error(`OpenRouter stream failed ${res.status}: ${body.slice(0, 300)}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    // SSE frames are separated by double newlines; process complete lines.
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith("data:")) continue;
      const data = trimmed.slice(5).trim();
      if (data === "[DONE]") return;
      if (!data) continue;
      try {
        const json = JSON.parse(data);
        const delta: string | undefined = json.choices?.[0]?.delta?.content;
        if (delta) yield delta;
      } catch {
        // partial JSON across chunk boundary — will re-buffer on next read
        buffer = line + "\n" + buffer;
        break;
      }
    }
  }
}

/** Non-streamed completion returning the full text. */
export async function completeText(
  messages: ChatMessage[],
  opts: { maxTokens?: number; temperature?: number } = {},
): Promise<string> {
  const res = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: commonHeaders(),
    body: JSON.stringify({
      model: model(),
      messages,
      max_tokens: opts.maxTokens ?? 220,
      temperature: opts.temperature ?? 0.7,
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`OpenRouter failed ${res.status}: ${body.slice(0, 300)}`);
  }
  const json = await res.json();
  return json.choices?.[0]?.message?.content ?? "";
}

/** Completion parsed as JSON (judge). Strips code fences, tolerates
 *  leading prose, retries the parse on the first {...} block. */
export async function completeJson<T = unknown>(
  messages: ChatMessage[],
  opts: { maxTokens?: number } = {},
): Promise<T> {
  const raw = await completeText(messages, {
    maxTokens: opts.maxTokens ?? 200,
    temperature: 0,
  });
  return parseJsonLoose<T>(raw);
}

export function parseJsonLoose<T = unknown>(raw: string): T {
  let s = raw.trim();
  // strip ```json fences
  s = s.replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
  try {
    return JSON.parse(s) as T;
  } catch {
    const start = s.indexOf("{");
    const end = s.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(s.slice(start, end + 1)) as T;
    }
    throw new Error(`Could not parse JSON from model: ${raw.slice(0, 200)}`);
  }
}
