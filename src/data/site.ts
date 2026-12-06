// Business details shown across the site. Everything marked CONFIRM is a draft value
// that the Retrorift team must check before launch.

export const STORE = {
  name: "Retrorift Store",
  // From the Store Locator design in Figma
  addressLines: [
    "Landmark Towers",
    "Plot 5B, Water Corporation Road,",
    "Victoria Island Annex, Lagos, Nigeria.",
  ],
  hours: { days: "Monday to Saturday", time: "9am - 7pm" },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Landmark+Towers+Water+Corporation+Road+Victoria+Island+Lagos",
  // From the Contact design in Figma. CONFIRM: a branded address (e.g. hello@…) reads better.
  email: "Retrorift@gmail.com",
  // CONFIRM: the live web address, shown in the Privacy Policy once set
  website: "",
};

export const POLICY = {
  // CONFIRM every value here with the team
  returnWindowDays: 7, // the org policy's suggested return/exchange period
  lagosDelivery: "same-day or next-day", // from the Shipping Details design
  nationwideDelivery: "3–5 working days", // from the Shipping Details design
  warrantyDays: 90,
  reportIssueHours: 48,
  lastUpdated: "6 December 2026",
};

// CONFIRM: delivery fees charged at checkout (Naira)
export const SHIPPING_FEES = { lagos: 5000, nigeria: 10000, international: 25000 };
// CONFIRM: bulk delivery fees for wholesale orders (Naira)
export const WHOLESALE_SHIPPING_FEES = { lagos: 10000, nigeria: 20000, international: 60000 };

// CONFIRM: replace with the real profile links
export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "TikTok", href: "https://www.tiktok.com/" },
  { label: "X (Twitter)", href: "https://x.com/" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Help",
    links: [
      { label: "Contact Us", href: "/contact-us" },
      { label: "Shipping Details", href: "/shipping-details" },
      { label: "Returns & Exchanges", href: "/returns-exchanges" },
      { label: "FAQ", href: "/faq" },
      { label: "Warranty", href: "/warranty" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Store Locator", href: "/store-locator" },
      { label: "Product Care", href: "/product-care" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/our-story" },
      { label: "Blog", href: "/blog" },
      { label: "Sustainability", href: "/sustainability" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms & Conditions", href: "/terms-conditions" },
      { label: "Cookie Policy", href: "/cookie-policy" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
  { title: "Social", links: SOCIAL_LINKS, external: true },
];
