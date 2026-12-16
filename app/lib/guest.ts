// Shared guest-name helpers used by the admin link generator and the personalised invitation page.

export const PREFIXES = ["Mr.", "Mrs.", "Miss", "Mr. & Mrs.", "Family", "Dear"] as const;
export type Prefix = (typeof PREFIXES)[number];

/** Trims and collapses whitespace in a typed name. */
export const cleanName = (name: string) => name.replace(/\s+/g, " ").trim();

/**
 * Combines prefix + name into the name shown to the guest.
 * "Dear" is a greeting style, not a title, so it adds nothing here; the greeting adds "Dear" itself.
 */
export function displayName(prefix: Prefix, name: string) {
  const n = cleanName(name);
  if (!n) return "";
  switch (prefix) {
    case "Family":
      return `${n} and Family`;
    case "Dear":
      return n;
    default:
      return `${prefix} ${n}`;
  }
}

/** "Dear Mr. Sanjaya ❤️": never "Dear Dear …", because displayName() never contains "Dear". */
export const greeting = (name: string) => `Dear ${name} ❤️`;

/** Personalised link: {baseURL}/{display name, URL-encoded}. */
export const inviteLink = (baseUrl: string, name: string) => `${baseUrl.replace(/\/+$/, "")}/${encodeURIComponent(name)}`;

/** Reads the guest name back out of the URL path segment. */
export function guestFromParam(param: string) {
  let s = param;
  try {
    s = decodeURIComponent(param);
  } catch {
    /* already decoded or malformed: use as-is */
  }
  return cleanName(s).slice(0, 80);
}

export function inviteMessage(name: string, link: string, groom: string, bride: string) {
  return `${greeting(name)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${groom} & ${bride}`;
}
