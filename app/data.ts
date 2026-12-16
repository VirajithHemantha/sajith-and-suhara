// All invitation content lives here — edit this file to personalise the template.

export const C = {
  bg: "#FBF8F1",
  ink: "#3A4039",
  green: "#4A6151",
  greenDark: "#2F4137",
  greenMid: "#587261",
  greenDeep: "#3E5341",
  sage: "#8FA58B",
  gold: "#C7A24B",
  goldLight: "#D8BE84",
  muted: "#79817A",
  card: "#FFFDF8",
  cream: "#F6EFDD",
};

export const F = {
  body: 'var(--font-sn-body), "Cormorant Garamond", Georgia, serif',
  script: 'var(--font-mea), "Mea Culpa", cursive',
  sans: 'var(--font-montserrat), "Montserrat", sans-serif',
  deco: 'var(--font-cinzel-decorative), "Cinzel Decorative", serif',
  serif: 'var(--font-serif), "Playfair Display", serif',
  marcellus: 'var(--font-marcellus), "Marcellus", serif',
};

export const invitation = {
  groom: "Sajith",
  bride: "Suhara",
  groomFull: "D. Sajith Dilshan De Silva",
  brideFull: "W. Suhara Mihindi De Silva",
  groomParents: { father: "Mr. Sarath Dammika De Silva", mother: "Mrs. Kanthi Malrani De Silva" },
  brideParents: { father: "Mr. Susitha Srilal De Silva", mother: "Mrs. Geethika Dulani De Silva" },
  initials: ["S", "S"] as const,
  // ISO date-time with Sri Lanka offset — drives the countdown & calendar links
  weddingStart: "2027-02-11T18:00:00+05:30",
  weddingEnd: "2027-02-11T23:30:00+05:30",
  dateLong: "Thursday, February 11, 2027",
  dateShort: "11 . 02 . 27",
  rsvpBy: "Kindly respond at your earliest convenience",
  maxGuests: 4,

  // Photos (set to null to show the "Your photo" placeholder)
  heroPhoto: "/photos/hero.webp" as string | null,
  storyPhoto: "/photos/story.webp" as string | null,

  events: [
    { icon: "rings", title: "WEDDING CELEBRATION", time: "6:00 PM onwards", place: "Serenity Garden, Delduwa", detail: "Delduwa, Ambalangoda" },
  ],

  dressCode: {
    title: "Formal / Traditional",
    text: "Sarees, osariyas and suits in soft sage, olive green, ivory or gold would be lovely.",
    palette: ["#4A6151", "#8FA58B", "#F8F3EA", "#D8BE84", "#C7A24B"],
  },

  venue: {
    name: "Serenity Garden",
    address: "Delduwa, Ambalangoda, Sri Lanka",
  },

  // Google Apps Script web-app URL that saves RSVPs & wishes to Google Sheets.
  // The GOOGLE_SCRIPT_URL environment variable overrides this if set.
  sheetsWebAppUrl: "https://script.google.com/macros/s/AKfycbyj9cEH5gfn7j0FSMDs7eiLS5mrxhr1o5khvILAfcfFJBa3ensjcWlP43To3pCoznFZ5Q/exec",
};
