"use client";

import { Check, Copy, Link2, MessageSquareHeart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { C, F, invitation as inv } from "../data";
import { cleanName, displayName, greeting, inviteLink, inviteMessage, PREFIXES, type Prefix } from "../lib/guest";

const label = "mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.18em]";
const field = { fontFamily: F.sans, background: "#fff", border: "1px solid rgba(194, 121, 135, 0.5)", borderRadius: 10, color: C.ink };

type Generated = { name: string; link: string; message: string };

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Fallback for browsers/contexts without the async clipboard API (e.g. plain http on a LAN IP)
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

export default function AdminPanel() {
  const [prefix, setPrefix] = useState<Prefix>("Mr.");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Generated | null>(null);
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const preview = displayName(prefix, name);

  const generate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cleanName(name)) {
      setError("Please enter the guest's name.");
      setResult(null);
      return;
    }
    setError("");
    const base = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
    const link = inviteLink(base, preview);
    setResult({ name: preview, link, message: inviteMessage(preview, link, inv.groom, inv.bride) });
  };

  const copy = async (text: string, msg: string) => {
    await copyText(text);
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 2200);
  };

  // A link made from older inputs must not be copied by mistake.
  const stale = result !== null && result.name !== preview;
  const canCopy = result !== null && !stale;

  return (
    <main className="min-h-screen px-5 py-10 sm:py-16" style={{ background: C.bg, color: C.ink, fontFamily: F.sans }}>
      <div className="mx-auto max-w-xl">
        <header className="mb-8 text-center">
          <p className="text-[0.7rem] uppercase tracking-[0.32em]" style={{ color: C.roseDeep }}>
            {inv.groom} &amp; {inv.bride}
          </p>
          <h1 className="mt-2 text-2xl" style={{ fontFamily: F.marcellus, color: C.navy, letterSpacing: "0.04em" }}>
            Invitation Link Generator
          </h1>
        </header>

        <form
          onSubmit={generate}
          className="rounded-2xl p-6 sm:p-8"
          style={{ background: C.card, border: "1px solid rgba(194, 121, 135, 0.35)", boxShadow: "0 24px 50px -36px rgba(6,29,59,0.45)" }}
        >
          <div className="grid gap-4 sm:grid-cols-[minmax(0,10rem)_1fr]">
            <div>
              <label htmlFor="adm-prefix" className={label} style={{ color: C.roseDeep }}>
                Select prefix
              </label>
              <select
                id="adm-prefix"
                value={prefix}
                onChange={(e) => setPrefix(e.target.value as Prefix)}
                className="w-full px-3 py-3 focus:outline-none"
                style={field}
              >
                {PREFIXES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="adm-name" className={label} style={{ color: C.roseDeep }}>
                Guest name
              </label>
              <input
                id="adm-name"
                type="text"
                placeholder="e.g. Sanjaya"
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 focus:outline-none"
                style={field}
              />
            </div>
          </div>

          <p className="mt-4 text-sm" style={{ color: C.muted }}>
            Greeting preview: <strong style={{ color: C.navy }}>{preview ? greeting(preview) : "—"}</strong>
          </p>

          {error && (
            <p className="mt-3 text-sm" style={{ color: "#B3261E" }} role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.2em] transition-transform active:scale-95"
            style={{ background: "linear-gradient(135deg,#1F3F6B,#0B2A52)", color: C.cream }}
          >
            <Link2 className="h-4 w-4" aria-hidden /> Generate Link
          </button>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={!canCopy}
              onClick={() => result && copy(result.link, "Link copied!")}
              className="inline-flex items-center justify-center gap-2 rounded-full py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
              style={{ border: `1px solid ${C.navy}`, color: C.navy, background: "transparent" }}
            >
              <Copy className="h-4 w-4" aria-hidden /> Copy Link Only
            </button>
            <button
              type="button"
              disabled={!canCopy}
              onClick={() => result && copy(result.message, "Message copied!")}
              className="inline-flex items-center justify-center gap-2 rounded-full py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
              style={{ border: `1px solid ${C.navy}`, color: C.navy, background: "transparent" }}
            >
              <MessageSquareHeart className="h-4 w-4" aria-hidden /> Copy Full Message
            </button>
          </div>
          {stale && (
            <p className="mt-3 text-center text-xs" style={{ color: C.muted }}>
              Details changed: click Generate Link again to update.
            </p>
          )}
        </form>

        {result && (
          <section className="mt-6 rounded-2xl p-6 sm:p-8" style={{ background: "#fff", border: "1px solid rgba(194, 121, 135, 0.3)", opacity: stale ? 0.55 : 1 }}>
            <h2 className={label} style={{ color: C.roseDeep }}>
              Generated link
            </h2>
            <a href={result.link} target="_blank" rel="noopener noreferrer" className="block break-all text-sm underline" style={{ color: C.navy }}>
              {result.link}
            </a>
            <h2 className={`${label} mt-6`} style={{ color: C.roseDeep }}>
              Message preview
            </h2>
            <pre className="whitespace-pre-wrap text-sm leading-relaxed" style={{ fontFamily: F.sans, color: C.ink }}>
              {result.message}
            </pre>
          </section>
        )}
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center" aria-live="polite">
        {toast && (
          <span className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm shadow-lg" style={{ background: C.navy, color: C.cream }}>
            <Check className="h-4 w-4" aria-hidden /> {toast}
          </span>
        )}
      </div>
    </main>
  );
}
