"use client";

import { useState } from "react";

const inputCls =
  "w-full border border-[color:var(--color-carbon)] bg-[color:var(--color-paper)] px-3 py-2 font-mono text-sm text-[color:var(--color-ink)] outline-none focus:border-[color:var(--color-ink)]";

// Lets a signed-in player change the leaderboard handle. Optimistic: shows the
// saved name after a successful PATCH, with loading and taken/invalid errors.
export default function UsernameEditor({ current }: { current: string | null }) {
  const [value, setValue] = useState(current ?? "");
  const [saved, setSaved] = useState(current ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    setOk(false);
    try {
      const res = await fetch("/api/profile/username", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: value.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.username) {
        setSaved(data.username);
        setValue(data.username);
        setOk(true);
      } else {
        setError(data.message ?? "Could not save that name.");
      }
    } catch {
      setError("Could not save that name. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const dirty = value.trim() !== saved;

  return (
    <form onSubmit={save} className="paper rounded-sm p-4">
      <div className="label mb-1 text-[color:var(--color-carbon)]">Your leaderboard name</div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setOk(false);
          }}
          maxLength={20}
          placeholder="3 to 20 letters, numbers or _"
          className={inputCls + " max-w-xs"}
          aria-label="Leaderboard name"
        />
        <button
          type="submit"
          disabled={busy || !dirty || value.trim().length < 3}
          className="btn px-4 py-2 text-xs disabled:opacity-50"
        >
          {busy ? (
            <span>
              Saving<span className="tty-caret" />
            </span>
          ) : (
            "Save"
          )}
        </button>
      </div>
      {error && <div className="mt-2 text-xs text-[color:var(--color-carbon)]">{error}</div>}
      {ok && !error && (
        <div className="mt-2 text-xs" style={{ color: "var(--color-bulb)" }}>
          Saved.
        </div>
      )}
    </form>
  );
}
