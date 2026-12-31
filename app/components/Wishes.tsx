"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { C, F } from "../data";
import { submitForm } from "../lib/submit";
import { Reveal } from "./ui";

const label = "text-[0.68rem] uppercase tracking-[0.18em]";
const field = { fontFamily: F.body, background: C.bg, border: "1px solid rgba(194, 121, 135, 0.45)", borderRadius: 10, color: C.ink };

// Wishes go straight to Google Sheets for the couple: they are never shown on the invitation.
export default function Wishes({ invitedAs }: { invitedAs?: string }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!message.trim()) return setError("Please write a few words for the couple.");
    setError("");
    setSending(true);
    try {
      await submitForm({ type: "wish", name, message, invitedAs });
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="wishes" className="px-6 py-16 sm:px-7 sm:py-24">
      <Reveal className="mx-auto max-w-xl text-center">
        <span className="mb-3 block text-[0.72rem] uppercase tracking-[0.34em]" style={{ fontFamily: F.sans, color: C.roseDeep }}>
          Leave a note
        </span>
        <h2 className="mb-4 leading-tight" style={{ fontFamily: F.deco, color: C.navy, fontWeight: 600, fontSize: "clamp(1.5rem,3.6vw,2.5rem)", letterSpacing: "0.07em" }}>
          SEND YOUR <span style={{ color: C.rose }}>WISHES</span>
        </h2>
        <p className="mx-auto mb-9 max-w-[46ch]" style={{ color: C.muted }}>
          Share a blessing, a memory or a few kind words. Your message goes privately to the couple.
        </p>

        <form
          onSubmit={submit}
          className="rounded-[22px] px-6 py-9 text-left sm:px-12 sm:py-11"
          style={{ background: C.card, border: "1px solid rgba(194, 121, 135, 0.35)", boxShadow: "0 30px 60px -40px rgba(6,29,59,0.4)" }}
        >
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-3 py-6 text-center">
                <Heart className="h-9 w-9 fill-current" style={{ color: C.rose }} aria-hidden />
                <p style={{ fontFamily: F.script, color: C.navy, fontSize: "2.2rem", lineHeight: 1 }}>Thank you{name ? `, ${name.split(" ")[0]}` : ""}</p>
                <p style={{ color: C.muted }}>Your wishes have been sent to the couple with love.</p>
              </motion.div>
            ) : (
              <motion.div key="form" exit={{ opacity: 0 }}>
                <div className="mb-5 flex flex-col gap-1.5">
                  <label htmlFor="lv-wish-name" className={label} style={{ fontFamily: F.sans, color: C.roseDeep }}>
                    Your name
                  </label>
                  <input
                    id="lv-wish-name"
                    type="text"
                    required
                    maxLength={120}
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 focus:outline-none"
                    style={field}
                  />
                </div>
                <div className="mb-5 flex flex-col gap-1.5">
                  <label htmlFor="lv-wish-msg" className={label} style={{ fontFamily: F.sans, color: C.roseDeep }}>
                    Your wishes
                  </label>
                  <textarea
                    id="lv-wish-msg"
                    required
                    rows={4}
                    maxLength={1000}
                    placeholder="Write your wishes for the couple…"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-y px-4 py-3 focus:outline-none"
                    style={field}
                  />
                </div>

                {error && (
                  <p className="mb-4 text-center text-sm" style={{ color: "#B3261E" }} role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full py-4 text-[0.8rem] font-semibold uppercase tracking-[0.22em] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 disabled:cursor-wait disabled:opacity-70"
                  style={{ fontFamily: F.sans, background: "linear-gradient(135deg,#1F3F6B,#0B2A52)", color: C.cream, boxShadow: "0 14px 30px -12px rgba(6,29,59,0.55)" }}
                >
                  {sending ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Send className="h-3.5 w-3.5" aria-hidden />}
                  {sending ? "Sending…" : "Send wishes"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </Reveal>
    </section>
  );
}
