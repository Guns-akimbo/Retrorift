// Home page content. Copy and prices are the Figma placeholders until the real collection arrives.

export const NAV_LINKS = [
  { label: "Shop", href: "/shop", hasMenu: true },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Exclusive", href: "/exclusive" },
  { label: "Wholesale", href: "/wholesale" },
] as const;

export const SHOP_MENU = [
  { label: "Men", href: "/shop?category=men" },
  { label: "Women", href: "/shop?category=women" },
  { label: "Unisex", href: "/shop?category=unisex" },
  { label: "New drops", href: "/shop?sort=new" },
] as const;

export const INTRO = {
  title: "Style that speaks before you do.",
  body: "Have a question, need assistance, or just want to say hello? We're always happy to hear from you. Reach out, and let's make your experience with us a great one.",
};

export type Product = { id: string; name: string; price: number; image: string };

export const NEW_DROPS: Product[] = [
  { id: "nd-1", name: "Crop Top", price: 55000, image: "/images/home/product-purple.png" },
  { id: "nd-2", name: "Crop Top", price: 55000, image: "/images/home/product-green.png" },
  { id: "nd-3", name: "Crop Top", price: 55000, image: "/images/home/product-beige.png" },
  { id: "nd-4", name: "Crop Top", price: 55000, image: "/images/home/product-pink.png" },
];

export const DECEMBER_COLLECTION: Product[] = [
  { id: "dc-1", name: "Crop Top", price: 55000, image: "/images/home/product-beige.png" },
  { id: "dc-2", name: "Crop Top", price: 55000, image: "/images/home/product-purple.png" },
  { id: "dc-3", name: "Crop Top", price: 55000, image: "/images/home/product-pink.png" },
  { id: "dc-4", name: "Crop Top", price: 55000, image: "/images/home/product-green.png" },
];

export const COLLECTION_SLIDES = [
  {
    image: "/images/home/slide-cargo.png",
    alt: "Two models in pink and tan cargo sets against a purple and orange backdrop",
    cta: "Explore Collections",
    href: "/shop",
  },
  {
    image: "/images/home/hoodie-or-sweatshirt.png",
    alt: "Two models in brown and navy hoodies sitting against a colour-blocked wall",
    cta: "Shop Hoodies",
    href: "/shop?category=hoodies",
  },
  {
    image: "/images/home/unisex-rack.png",
    alt: "A rail of colourful t-shirts on white hangers",
    cta: "Shop Tees",
    href: "/shop?category=tees",
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Help",
    links: ["Contact Us", "Shipping Details", "Returns & Exchanges", "FAQ", "Warranty"],
  },
  { title: "Services", links: ["Store Locator", "Product Care"] },
  { title: "About", links: ["Our Story", "Blog", "Sustainability"] },
  { title: "Legal", links: ["Terms & Conditions", "Cookie Policy", "Privacy Policy"] },
  { title: "Social", links: ["Instagram", "Facebook", "TikTok", "X (Twitter)"] },
];

export const formatNaira = (amount: number) => `₦${amount.toLocaleString("en-NG")}`;
