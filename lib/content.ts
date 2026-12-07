import { SITE } from "./site";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Technology", href: "#technology" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Industries", href: "#industries" },
] as const;

export const contactHref = SITE.contactEmail ? `mailto:${SITE.contactEmail}` : "#contact";

export const capabilities = [
  {
    title: "NFC & RFID Technology",
    body: "Smart cards, tags, chips, readers, and contactless interaction systems.",
  },
  {
    title: "Digital Identity",
    body: "Technology connecting physical identities to digital experiences.",
  },
  {
    title: "Access Management",
    body: "Contactless access control and identity verification.",
  },
  {
    title: "Attendance Management",
    body: "Automated attendance infrastructure for businesses, schools, and institutions.",
  },
  {
    title: "Payment Infrastructure",
    body: "NFC-enabled payment solutions and contactless transaction experiences.",
  },
  {
    title: "Software Infrastructure",
    body: "APIs, dashboards, backend services, and integrations that power our hardware ecosystem.",
  },
] as const;

export type Layer = {
  tag: string;
  name: string;
  body: string;
  nodes: string[];
  tone: "physical" | "digital" | "world";
};

export const infrastructureLayers: Layer[] = [
  {
    tag: "Layer 01 · Physical",
    name: "Hardware",
    body: "The physical touchpoint: chips, cards, tags and readers.",
    nodes: ["NFC/RFID chips", "Smart cards & tags", "Readers"],
    tone: "physical",
  },
  {
    tag: "Layer 02 · Firmware",
    name: "Programming",
    body: "Every card and tag is encoded and linked to an identity.",
    nodes: ["Card & tag programming", "Secure encoding"],
    tone: "physical",
  },
  {
    tag: "Layer 03 · Infrastructure",
    name: "APIs & Backend",
    body: "Services that resolve each tap and route it to the right place.",
    nodes: ["Card management APIs", "Backend services", "Integrations"],
    tone: "digital",
  },
  {
    tag: "Layer 04 · Platforms",
    name: "Identity & Dashboards",
    body: "Where people and organisations manage identities and activity.",
    nodes: ["Digital identity platforms", "Management dashboards", "Access & attendance"],
    tone: "digital",
  },
  {
    tag: "Layer 05 · Real world",
    name: "Applications",
    body: "Products that turn the stack into everyday experiences.",
    nodes: ["Abio.site", "Aedu", "SekuredRealEstate", "Awallet"],
    tone: "world",
  },
];

export const abio: {
  name: string;
  category: string;
  status: ProductStatus;
  body: string;
  href: string;
  features: string[];
} = {
  name: "Abio.site",
  category: "Digital Identity & Interaction",
  status: "Live",
  body: "A platform connecting physical presence to digital experiences through NFC technology.",
  href: "https://abio.site",
  features: [
    "Digital business profiles",
    "Acard NFC business cards",
    "Astand NFC business stands",
    "Business identity & staff management",
    "Digital menus & bookings",
    "Enterprise card management",
  ],
};

export type ProductStatus = "Live" | "Available" | "In development" | "Coming soon";

export const products: {
  name: string;
  category: string;
  status: ProductStatus;
  body: string;
  motif: "store" | "edu" | "wallet" | "property";
}[] = [
  {
    name: "Astore",
    category: "Hardware Marketplace",
    status: "Available",
    body: "A marketplace for NFC/RFID cards, tags, chips, and hardware components, supporting developers, businesses, and organisations.",
    motif: "store",
  },
  {
    name: "Aedu",
    category: "Education Technology",
    status: "Available",
    body: "NFC-powered student and staff identification, attendance tracking, school access management, and institutional identity.",
    motif: "edu",
  },
  {
    name: "Awallet",
    category: "Digital Payment Infrastructure",
    status: "In development",
    body: "A payment-focused vertical exploring NFC-powered contactless payments and transaction experiences.",
    motif: "wallet",
  },
  {
    name: "SekuredRealEstate",
    category: "Property Access Solutions",
    status: "Coming soon",
    body: "Smart access, resident identification, and controlled entry systems for property management.",
    motif: "property",
  },
];

export const abioSteps = [
  "A person receives an Acard NFC business card.",
  "They tap it against an NFC-enabled smartphone.",
  "Their digital business profile opens.",
  "Contact information, social links, and business identity become accessible.",
] as const;

export const industries = [
  {
    name: "Businesses & Enterprises",
    body: "Identity, access, and card management for teams of every size.",
  },
  {
    name: "Schools & Universities",
    body: "Student and staff ID, automated attendance, and campus access.",
  },
  {
    name: "Hospitality & Restaurants",
    body: "Tap-to-view menus, bookings, and guest interactions.",
  },
  {
    name: "Real Estate & Property",
    body: "Resident identification and controlled, contactless entry.",
  },
  {
    name: "Developers & Integrators",
    body: "Hardware, APIs, and integrations to build your own solutions on.",
  },
  {
    name: "Individuals & Professionals",
    body: "A professional identity that lives in a single tap.",
  },
] as const;

export const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Technology", href: "#technology" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Industries", href: "#industries" },
  { label: "Contact", href: "#contact" },
] as const;

export const footerProducts = [
  { label: "Abio.site", href: "https://abio.site", external: true },
  { label: "Astore", href: "#ecosystem", external: false },
  { label: "Aedu", href: "#ecosystem", external: false },
  { label: "Awallet", href: "#ecosystem", external: false },
  { label: "SekuredRealEstate", href: "#ecosystem", external: false },
] as const;
