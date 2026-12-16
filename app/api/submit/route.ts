import { NextResponse } from "next/server";
import { invitation } from "../../data";

// Forwards RSVPs and wishes to the Google Apps Script web app, which writes them to Google Sheets.
// Going through the server lets us read the script's reply and keeps the browser free of CORS issues.

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const url = process.env.GOOGLE_SCRIPT_URL || invitation.sheetsWebAppUrl;
  if (!url) return NextResponse.json({ ok: false, error: "Google Sheets is not connected yet." }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const type = body.type;
  const name = clip(body.name, 120);
  const invitedAs = clip(body.invitedAs, 120);
  let payload: Record<string, unknown>;

  if (type === "rsvp") {
    if (!name || typeof body.attending !== "boolean") return NextResponse.json({ ok: false, error: "Missing details." }, { status: 400 });
    const guests = body.attending ? Math.min(invitation.maxGuests, Math.max(1, Number(body.guests) || 1)) : 0;
    payload = { type, name, attending: body.attending, guests, invitedAs };
  } else if (type === "wish") {
    const message = clip(body.message, 1000);
    if (!name || !message) return NextResponse.json({ ok: false, error: "Missing details." }, { status: 400 });
    payload = { type, name, message, invitedAs };
  } else {
    return NextResponse.json({ ok: false, error: "Unknown form." }, { status: 400 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      cache: "no-store",
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) throw new Error(data?.error || `Script responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Google Sheets submit failed:", err);
    return NextResponse.json({ ok: false, error: "Could not save right now. Please try again." }, { status: 502 });
  }
}
