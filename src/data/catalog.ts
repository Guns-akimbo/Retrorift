// Product catalogue for the storefront prototype.
// CONFIRM: names, prices, colours, stock and descriptions are placeholders built around the
// photos in the Figma file. Replace with the real collection when it arrives.

export const SIZES = ["S", "M", "L", "XL", "2XL"] as const;
export type Size = (typeof SIZES)[number];

export const CATEGORIES = [
  { id: "men", label: "Men", image: "/images/home/tracksuit-lobby.png" },
  { id: "women", label: "Women", image: "/images/home/tile-crochet.png" },
  { id: "unisex", label: "Unisex", image: "/images/home/product-purple.png" },
] as const;
export type Category = (typeof CATEGORIES)[number]["id"];

export const PRODUCT_TYPES = [
  { id: "t-shirts", label: "T-Shirts" },
  { id: "tank-tops", label: "Tank tops" },
  { id: "sweatshirts", label: "Sweatshirts" },
  { id: "hoodie", label: "Hoodie" },
  { id: "shorts", label: "Shorts" },
  { id: "jorts", label: "Jorts" },
  { id: "baggie-pants", label: "Baggie Pants" },
] as const;
export type ProductType = (typeof PRODUCT_TYPES)[number]["id"];

export const COLLECTIONS = [
  {
    id: "end-of-year",
    label: "End of the year Collection",
    blurb: "Statement knits and sets to close the year loud.",
    image: "/images/home/tile-turtleneck.png",
  },
  {
    id: "cozy",
    label: "Cozy Collection",
    blurb: "Heavyweight fleece, relaxed cuts, all-day comfort.",
    image: "/images/home/ws-hoodies.png",
  },
] as const;
export type CollectionId = (typeof COLLECTIONS)[number]["id"];

export type Colour = {
  name: string;
  hex: string;
  image: string;
  /** Transparent cut-out of the garment alone, used to stack outfits in the Lookbook */
  cutout?: string;
};

export type Product = {
  slug: string;
  name: string;
  price: number;
  category: Category;
  type: ProductType;
  collection: CollectionId;
  colours: Colour[];
  /** Sizes currently in stock */
  inStock: Size[];
  extraImages?: string[];
  description: string;
  details: string[];
  /** Part of the Limited Edition drop (CONFIRM: which pieces are limited) */
  limited?: boolean;
  bestSelling: number; // lower sells better
  addedAt: string; // ISO date, for "newest" sorting
};

const img = (path: string) => `/images/${path}`;

export const PRODUCTS: Product[] = [
  {
    slug: "wide-leg-sweatpants",
    name: "Wide-Leg Sweatpants",
    price: 35000,
    category: "unisex",
    type: "baggie-pants",
    collection: "cozy",
    colours: [
      { name: "Purple", hex: "#5b1f78", image: img("home/product-purple.png") },
      { name: "Forest Green", hex: "#0f5a36", image: img("home/product-green.png") },
      { name: "Sand", hex: "#d9bf98", image: img("home/product-beige.png") },
      { name: "Royal Blue", hex: "#1f2fc4", image: img("home/women-blue.png") },
    ],
    inStock: ["M", "L", "XL", "2XL"],
    description:
      "Our signature wide-leg sweatpant: a relaxed, floor-skimming cut that works as hard with a crisp tee as it does with a hoodie.",
    details: [
      "Relaxed wide-leg fit",
      "Elasticated waistband with drawcord",
      "Side pockets",
      "Pairs with the Boxy Tee for the full look",
    ],
    bestSelling: 1,
    addedAt: "2026-11-28",
  },
  {
    slug: "heavyweight-hoodie",
    limited: true,
    name: "Heavyweight Hoodie",
    price: 45000,
    category: "unisex",
    type: "hoodie",
    collection: "cozy",
    colours: [
      { name: "Black", hex: "#1b1b1d", image: img("home/ws-hoodies.png") },
      { name: "Cocoa", hex: "#5a3420", image: img("home/cards/hoodie.png") },
    ],
    inStock: ["S", "M", "L", "XL", "2XL"],
    description:
      "A boxy, dropped-shoulder hoodie in thick brushed fleece. Built to be your most-worn layer.",
    details: [
      "Oversized, dropped-shoulder fit",
      "Lined hood",
      "Kangaroo pocket",
      "Ribbed cuffs and hem",
    ],
    bestSelling: 2,
    addedAt: "2026-11-20",
  },
  {
    slug: "everyday-tracksuit-set",
    name: "Everyday Tracksuit Set",
    price: 95000,
    category: "men",
    type: "hoodie",
    collection: "end-of-year",
    colours: [
      { name: "Brown", hex: "#4a2a1a", image: img("home/tracksuit-product.jpg") },
      { name: "Black", hex: "#141414", image: img("home/tracksuit-lobby.png") },
    ],
    inStock: ["M", "L", "XL"],
    description:
      "Hoodie and wide-leg sweatpant, made to be worn together. One decision, a whole outfit.",
    details: ["Hoodie and sweatpants included", "Relaxed fit throughout", "Drawcord waist"],
    bestSelling: 3,
    addedAt: "2026-12-01",
  },
  {
    slug: "rift-tracksuit-pink",
    limited: true,
    name: "Rift Logo Tracksuit",
    price: 85000,
    category: "unisex",
    type: "hoodie",
    collection: "end-of-year",
    colours: [{ name: "Candy Pink", hex: "#f2b8c8", image: img("home/product-pink.png") }],
    inStock: ["S", "M", "L"],
    description: "Zip hoodie and matching pants with the Retrorift wordmark running down the leg.",
    details: ["Zip-through hoodie", "Logo print down each leg", "Elasticated cuffs"],
    bestSelling: 6,
    addedAt: "2026-12-03",
  },
  {
    slug: "fleece-joggers",
    name: "Fleece Joggers",
    price: 32000,
    category: "unisex",
    type: "baggie-pants",
    collection: "cozy",
    colours: [{ name: "Mixed", hex: "#8a7f72", image: img("home/ws-sweatpants.jpg") }],
    inStock: ["S", "M", "L", "XL"],
    description: "Soft brushed-back joggers with a relaxed leg and elasticated cuff.",
    details: ["Relaxed leg", "Elasticated cuffs", "Drawcord waist", "Side pockets"],
    bestSelling: 4,
    addedAt: "2026-11-10",
  },
  {
    slug: "lounge-shorts",
    name: "Lounge Shorts",
    price: 22000,
    category: "unisex",
    type: "shorts",
    collection: "cozy",
    colours: [{ name: "Mixed", hex: "#6b625a", image: img("home/ws-shorts.jpg") }],
    inStock: ["S", "M", "L", "XL", "2XL"],
    description: "Above-the-knee fleece shorts for warm days and lazy weekends.",
    details: ["Above-the-knee length", "Drawcord waist", "Side pockets"],
    bestSelling: 7,
    addedAt: "2026-10-30",
  },
  {
    slug: "boxy-tee",
    name: "Boxy Tee",
    price: 18000,
    category: "unisex",
    type: "t-shirts",
    collection: "cozy",
    colours: [{ name: "Mixed", hex: "#5a1f24", image: img("home/ws-tees.jpg") }],
    inStock: ["S", "M", "L", "XL", "2XL"],
    description: "A heavyweight, boxy tee with a thick rib collar. The base layer for everything.",
    details: ["Boxy, cropped-length fit", "Thick rib collar", "Dropped shoulders"],
    bestSelling: 5,
    addedAt: "2026-11-05",
  },
  {
    slug: "checkerboard-crochet-set",
    limited: true,
    name: "Checkerboard Crochet Set",
    price: 78000,
    category: "women",
    type: "tank-tops",
    collection: "end-of-year",
    colours: [{ name: "Black & Cream", hex: "#2a2622", image: img("home/tile-crochet.png") }],
    inStock: ["S", "M", "L"],
    description: "Hand-feel crochet crop top and maxi skirt in a bold black-and-cream check.",
    details: ["Crop top and maxi skirt", "Open crochet knit", "Wide bell sleeves"],
    bestSelling: 8,
    addedAt: "2026-12-02",
  },
  {
    slug: "maze-knit-turtleneck",
    limited: true,
    name: "Maze Knit Turtleneck",
    price: 68000,
    category: "women",
    type: "sweatshirts",
    collection: "end-of-year",
    colours: [{ name: "Burgundy", hex: "#5c1420", image: img("home/tile-turtleneck.png") }],
    inStock: ["M", "L", "XL"],
    description: "An oversized turtleneck in a graphic maze knit. Wear it with tailored trousers.",
    details: ["Oversized fit", "Chunky ribbed turtleneck", "Graphic jacquard knit"],
    bestSelling: 9,
    addedAt: "2026-11-25",
  },
  {
    slug: "cream-crew-sweater",
    limited: true,
    name: "Cream Crew Sweater",
    price: 42000,
    category: "men",
    type: "sweatshirts",
    collection: "cozy",
    colours: [{ name: "Cream", hex: "#e8dcc6", image: img("home/cards/sweater.png") }],
    inStock: [], // sold out: shows the sold-out card and the back-in-stock sign-up
    description: "A soft crew-neck sweater with a collar peek. Easy over shirts or on its own.",
    details: ["Regular fit", "Ribbed collar, cuffs and hem"],
    bestSelling: 10,
    addedAt: "2026-11-15",
  },
  {
    slug: "denim-jorts",
    limited: true,
    name: "Denim Jorts",
    price: 30000,
    category: "women",
    type: "jorts",
    collection: "end-of-year",
    colours: [{ name: "Mid Wash", hex: "#3e5a85", image: img("home/cards/cap.png") }],
    inStock: ["S", "M", "L", "XL"],
    description: "Long, baggy denim shorts that sit below the knee.",
    details: ["Baggy, below-the-knee length", "Five-pocket design", "Button and zip fly"],
    bestSelling: 11,
    addedAt: "2026-11-12",
  },
  {
    slug: "oversized-sweatshirt",
    name: "Oversized Sweatshirt",
    price: 40000,
    category: "unisex",
    type: "sweatshirts",
    collection: "cozy",
    colours: [
      { name: "Heather Grey", hex: "#a7a7a5", image: img("home/cards/chair.png") },
      { name: "Black", hex: "#141414", image: img("home/cards/black-sweat.png") },
    ],
    inStock: ["M", "L", "XL", "2XL"],
    description: "A slouchy crew-neck sweatshirt with room to move.",
    details: ["Oversized fit", "Ribbed collar, cuffs and hem", "Brushed fleece inside"],
    bestSelling: 12,
    addedAt: "2026-11-08",
  },
  {
    slug: "crop-tank",
    name: "Crop Tee",
    price: 15000,
    category: "women",
    type: "tank-tops",
    collection: "cozy",
    colours: [{ name: "Grey", hex: "#bcbcbc", image: img("home/cards/headphones.png") }],
    inStock: ["S", "M", "L"],
    description: "A fitted cropped tee that balances baggy bottoms.",
    details: ["Fitted, cropped length", "Short sleeves"],
    bestSelling: 13,
    addedAt: "2026-10-28",
  },
  // From the Figma Lookbook. CONFIRM: names and prices are placeholders.
  {
    slug: "classic-crew-sweatshirt",
    name: "Classic Crew Sweatshirt",
    price: 38000,
    category: "unisex",
    type: "sweatshirts",
    collection: "cozy",
    colours: (
      [
        ["Burgundy", "#5c1420", "burgundy"],
        ["Cream", "#efece4", "cream"],
        ["Navy", "#1c2a55", "navy"],
        ["Olive", "#4b5a26", "olive"],
        ["Black", "#141416", "black"],
      ] as const
    ).map(([name, hex, file]) => {
      const image = img(`lookbook/sweat-${file}.webp`);
      return { name, hex, image, cutout: image };
    }),
    inStock: ["S", "M", "L", "XL", "2XL"],
    description: "A heavyweight crew-neck sweatshirt with a kangaroo pocket, in five easy colours.",
    details: ["Relaxed, dropped-shoulder fit", "Kangaroo pocket", "Ribbed collar, cuffs and hem"],
    bestSelling: 3,
    addedAt: "2026-12-01",
  },
  {
    slug: "cropped-tee",
    name: "Cropped Tee",
    price: 18000,
    category: "women",
    type: "t-shirts",
    collection: "cozy",
    colours: [
      {
        name: "Burgundy",
        hex: "#5c1420",
        image: img("lookbook/cutout-cropped-tee.webp"),
        cutout: img("lookbook/cutout-cropped-tee.webp"),
      },
    ],
    inStock: ["S", "M", "L", "XL"],
    description: "A boxy cropped tee that sits right at the waist of high-rise bottoms.",
    details: ["Boxy, cropped fit", "Short sleeves", "Heavy cotton jersey"],
    bestSelling: 6,
    addedAt: "2026-12-01",
  },
  {
    slug: "cuffed-joggers",
    name: "Cuffed Joggers",
    price: 40000,
    category: "unisex",
    type: "baggie-pants",
    collection: "cozy",
    colours: [
      {
        name: "Black",
        hex: "#141416",
        image: img("lookbook/cutout-joggers.webp"),
        cutout: img("lookbook/cutout-joggers.webp"),
      },
    ],
    inStock: ["S", "M", "L", "XL", "2XL"],
    description: "Roomy joggers with a drawcord waist and cuffed ankles.",
    details: ["Baggy leg", "Elasticated cuffs", "Drawcord waist", "Side pockets"],
    bestSelling: 5,
    addedAt: "2026-12-01",
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((product) => product.slug === slug);
export const getCollection = (id: string) => COLLECTIONS.find((collection) => collection.id === id);
export const productImage = (product: Product) => product.colours[0].image;

export const formatNaira = (amount: number) => `₦${amount.toLocaleString("en-NG")}`;

export const SORTS = [
  { id: "best-selling", label: "Best Selling" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
] as const;
export type SortId = (typeof SORTS)[number]["id"];

export const isSoldOut = (product: Product) => product.inStock.length === 0;

/** Sorts by the chosen order, always keeping sold-out pieces at the end. */
export function sortProducts(products: Product[], sort: SortId) {
  const sorted = sortBy([...products], sort);
  return [...sorted.filter((p) => !isSoldOut(p)), ...sorted.filter(isSoldOut)];
}

function sortBy(list: Product[], sort: SortId) {
  switch (sort) {
    case "newest":
      return list.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    default:
      return list.sort((a, b) => a.bestSelling - b.bestSelling);
  }
}
