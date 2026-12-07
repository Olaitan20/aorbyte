export const SITE = {
  name: "Aorbyte Technologies",
  shortName: "Aorbyte",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aorbyte.vercel.app",
  tagline: "Building the technology behind Africa’s next digital revolution.",
  description:
    "Aorbyte Technologies is a Lagos-based technology infrastructure company building NFC/RFID-powered hardware and software for identity, access, attendance and payments across Africa.",
  location: "Lagos, Nigeria",
  // Only verified accounts belong here. Leave empty until confirmed.
  socials: [] as { label: string; href: string }[],
  // Set to a real address (e.g. "hello@aorbyte.com") to turn the contact CTAs into mailto links.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
} as const;

export const THEME_STORAGE_KEY = "aorbyte-theme";
