import type { Metadata } from "next";
import Invitation from "../components/Invitation";
import { invitation } from "../data";
import { guestFromParam } from "../lib/guest";

type Props = { params: Promise<{ guest: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guest = guestFromParam((await params).guest);
  return {
    title: `${invitation.groom} & ${invitation.bride} — Wedding Invitation${guest ? ` for ${guest}` : ""}`,
    robots: { index: false, follow: false },
  };
}

export default async function GuestPage({ params }: Props) {
  const guest = guestFromParam((await params).guest);
  return (
    <>
      <h1 className="sr-only">
        {invitation.groom} &amp; {invitation.bride} wedding invitation{guest ? ` for ${guest}` : ""}
      </h1>
      <Invitation guest={guest || undefined} />
    </>
  );
}
