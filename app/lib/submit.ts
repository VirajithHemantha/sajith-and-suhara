/** Sends an RSVP or wish to /api/submit; throws with a readable message on failure. */
export async function submitForm(data: Record<string, unknown>) {
  const res = await fetch("/api/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.ok) throw new Error(json?.error || "Something went wrong. Please try again.");
}
