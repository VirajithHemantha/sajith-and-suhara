// All invitation content lives here — edit this file to personalise the template.

// Navy, rose gold & blush theme
export const C = {
  bg: "#FFF8F8",
  ink: "#26324A",
  navy: "#061D3B",
  rose: "#C27987",
  roseDeep: "#A2566A", // small text on light backgrounds
  roseLight: "#E6AFAD",
  blush: "#F9CED9",
  gold: "#B8935A",
  goldLight: "#E8CFA0",
  muted: "#5F6980",
  card: "#FFFDFD",
  cream: "#FDEEF0",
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
  heroPhoto: "/photos/couple-hero.webp" as string | null,
  storyPhotos: ["/photos/couple-illustration.webp", "/photos/couple-portrait.webp"] as (string | null)[],
  footerPhoto: "/photos/couple-footer.webp",

  events: [
    { icon: "rings", title: "WEDDING CELEBRATION", time: "6:00 PM onwards", place: "Serenity Garden, Delduwa", detail: "Delduwa, Ambalangoda" },
  ],

  dressCode: {
    title: "Formal / Traditional",
    text: "Sarees, osariyas and suits in navy blue, blush pink, rose gold or gold would be lovely.",
    palette: ["#061D3B", "#34435C", "#C27987", "#F9CED9", "#C9A66B"],
  },

  venue: {
    name: "Serenity Garden",
    address: "Delduwa, Ambalangoda, Sri Lanka",
  },

  // Google Apps Script web-app URL that saves RSVPs & wishes to Google Sheets.
  // The GOOGLE_SCRIPT_URL environment variable overrides this if set.
  sheetsWebAppUrl: "https://script.google.com/macros/s/AKfycbyj9cEH5gfn7j0FSMDs7eiLS5mrxhr1o5khvILAfcfFJBa3ensjcWlP43To3pCoznFZ5Q/exec",
};
