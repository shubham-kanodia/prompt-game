"use client";

import { useState } from "react";

const inputCls =
  "w-full border border-[color:var(--color-carbon)] bg-[color:var(--color-paper)] px-3 py-2 font-mono text-sm text-[color:var(--color-ink)] outline-none focus:border-[color:var(--color-ink)]";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="mb-3 block">
      <span className="label mb-1 block text-[color:var(--color-carbon)]">{label}</span>
      {children}
    </label>
  );
}

// Simple contact form: name, email, message. Posts to /api/contact which stores
// the submission. Shows loading, a success note, and validation errors.
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setSent(true);
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setError(data.message ?? "Could not send. Please try again.");
      }
    } catch {
      setError("Could not send. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div>
        <div className="stamp-title text-xl">Message sent</div>
        <p className="mt-2 text-sm text-[color:var(--color-ink)]">
          Thanks. We read every note and will get back to you.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <div className="stamp-title text-xl">Get in touch</div>
      <p className="mb-3 mt-1 text-sm text-[color:var(--color-carbon)]">
        A question, a bug, or a case idea. Tell us.
      </p>
      <Field label="Name">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={80}
          required
          className={inputCls}
          autoComplete="name"
        />
      </Field>
      <Field label="Email">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          maxLength={120}
          required
          className={inputCls}
          autoComplete="email"
        />
      </Field>
      <Field label="Message">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={2000}
          required
          rows={4}
          className={inputCls + " resize-none"}
        />
      </Field>
      {error && <p className="mb-2 text-xs text-[color:var(--color-stamp)]">{error}</p>}
      <button
        type="submit"
        disabled={busy || !name.trim() || !email.trim() || message.trim().length < 2}
        className="btn btn--solid px-5 py-2 text-sm disabled:opacity-50"
      >
        {busy ? (
          <span>
            Sending<span className="tty-caret" />
          </span>
        ) : (
          "Send"
        )}
      </button>
    </form>
  );
}
