import { PRODUCTS, type Product } from "@/data/catalog";

// Home page content. Copy and prices are the Figma placeholders until the real collection arrives.

export const INTRO = {
  title: "Style that speaks before you do.",
  body: "Have a question, need assistance, or just want to say hello? We're always happy to hear from you. Reach out, and let's make your experience with us a great one.",
};

const pick = (...slugs: string[]) =>
  slugs
    .map((slug) => PRODUCTS.find((product) => product.slug === slug))
    .filter((p): p is Product => !!p);

export const NEW_DROPS = pick(
  "rift-tracksuit-pink",
  "everyday-tracksuit-set",
  "checkerboard-crochet-set",
  "wide-leg-sweatpants",
);
export const DECEMBER_COLLECTION = pick(
  "maze-knit-turtleneck",
  "heavyweight-hoodie",
  "denim-jorts",
  "oversized-sweatshirt",
);
