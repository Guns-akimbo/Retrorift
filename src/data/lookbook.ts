import { PRODUCTS, isSoldOut, type Product } from "@/data/catalog";

const img = (file: string) => `/images/lookbook/${file}`;

// Figma "Look Book" (776:11714). Sweatshirt colours for the try-on hero.
export const TRY_ON = {
  model: img("model.webp"),
  // Where the sweatshirt sits on the model photo, as a share of the model image box
  fit: { left: "14.04%", top: "18.09%", width: "70.46%" },
  colours: [
    { name: "Burgundy", hex: "#5c1420", image: img("sweat-burgundy.webp") },
    { name: "Cream", hex: "#efece4", image: img("sweat-cream.webp") },
    { name: "Navy", hex: "#1c2a55", image: img("sweat-navy.webp") },
    { name: "Olive", hex: "#4b5a26", image: img("sweat-olive.webp") },
    { name: "Black", hex: "#141416", image: img("sweat-black.webp") },
  ],
};

export const GALLERY = [
  { label: "Jorts", image: img("gallery-jorts.webp"), href: "/shop?type=jorts" },
  { label: "Joggers", image: img("gallery-joggers.webp"), href: "/shop?type=baggie-pants" },
  { label: "Sweatshirt", image: img("gallery-sweatshirt.webp"), href: "/shop?type=sweatshirts" },
  {
    label: "Joggers & Sweatshirt",
    image: img("gallery-joggers-sweatshirt.webp"),
    href: "/shop?type=sweatshirts,baggie-pants",
  },
];

export const THREE_STYLES_IMAGE = img("three-styles.webp");

// Looks pair one top with one bottom. Sets (tracksuits, co-ords) are complete outfits already.
const TOP_TYPES = ["t-shirts", "tank-tops", "sweatshirts", "hoodie"];
const BOTTOM_TYPES = ["shorts", "jorts", "baggie-pants"];
const isSet = (p: Product) => /set|tracksuit/.test(p.slug);
const wearable = PRODUCTS.filter((p) => !isSoldOut(p) && !isSet(p));

export type Gender = "female" | "male" | "any";
export const GENDERS: { id: Gender; label: string }[] = [
  { id: "female", label: "Female" },
  { id: "male", label: "Male" },
  { id: "any", label: "Any" },
];

const fits = (p: Product, gender: Gender) =>
  gender === "any" ||
  p.category === "unisex" ||
  (gender === "female" ? p.category === "women" : p.category === "men");

export const TOP_TYPE_OPTIONS = TOP_TYPES;
export const BOTTOM_TYPE_OPTIONS = BOTTOM_TYPES;

export const lookTops = (gender: Gender) =>
  wearable.filter((p) => TOP_TYPES.includes(p.type) && fits(p, gender));
export const lookBottoms = (gender: Gender) =>
  wearable.filter((p) => BOTTOM_TYPES.includes(p.type) && fits(p, gender));
