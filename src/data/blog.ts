// Blog articles. The first one is the article written in the Figma "Blog Details" design;
// the other three are starter articles in the brand voice for the team to edit.

export type Block =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "image"; src: string; alt: string }
  | { type: "pair"; images: { src: string; alt: string }[] };

export type Post = {
  slug: string;
  title: string;
  date: string; // ISO
  excerpt: string;
  image: string;
  imageAlt: string;
  caption?: string;
  body: Block[];
};

export const POSTS: Post[] = [
  {
    slug: "build-a-wardrobe-that-never-goes-out-of-style",
    title: "The Art of Building a Wardrobe That Never Goes Out of Style",
    date: "2026-11-01",
    excerpt:
      "Building a wardrobe isn't about owning the latest trends or filling your closet with endless pieces. It's about finding clothes that make you feel confident, express your personality and remain relevant long after the season changes.",
    image: "/images/pages/blog-street.jpg",
    imageAlt: "A model in a brown tank top and white joggers on a city street",
    caption: "A model wearing Retrorift joggers and a tank top.",
    body: [
      { type: "h2", text: "Trends come and go. Personal style is forever." },
      {
        type: "p",
        text: "Building a wardrobe isn't about owning the latest trends or filling your closet with endless pieces. It's about finding clothes that make you feel confident, express your personality and remain relevant long after the season changes. In a world where fashion trends move faster than ever, there's something refreshing about a wardrobe that stands the test of time: pieces you can wear repeatedly, style differently and still feel good in.",
      },
      {
        type: "p",
        text: "So, how do you build a wardrobe that never goes out of style? It starts with knowing what works for you.",
      },
      { type: "h3", text: "1. Invest in the essentials" },
      {
        type: "p",
        text: "Every great wardrobe starts with the basics. Think well-fitted tees, classic sweatshirts, versatile hoodies, relaxed trousers and denim that never misses. These are the pieces that make getting dressed easier. They're easy to combine, work across different occasions and give you room to experiment with your personal style. The secret isn't having more clothes; it's having the right ones.",
      },
      { type: "h3", text: "2. Choose comfort without compromising style" },
      {
        type: "p",
        text: "Looking good shouldn't mean feeling uncomfortable. The best outfits strike a balance between looking put together and feeling completely at ease. Relaxed silhouettes, breathable fabrics and easy-to-wear pieces are worth making room for. Whether you're stepping out for a casual day or putting together a laid-back weekend look, comfort should always be part of the equation.",
      },
      { type: "h3", text: "3. Find your signature style" },
      {
        type: "p",
        text: "Not every trend deserves a place in your wardrobe. While it's fun to experiment, understanding your personal style helps you make better fashion choices. Maybe you love oversized fits, minimalist outfits, bold graphics or effortless streetwear. Whatever your preference, let your wardrobe reflect it. Wear what feels like you, not just what's currently popular.",
      },
      {
        type: "pair",
        images: [
          {
            src: "/images/pages/blog-desk.jpg",
            alt: "A woman thinking at her desk in front of a laptop",
          },
          {
            src: "/images/pages/store-hero.jpg",
            alt: "Rails of hoodies and sweatshirts inside the store",
          },
        ],
      },
      { type: "h3", text: "4. Master the art of mixing and matching" },
      {
        type: "p",
        text: "A versatile wardrobe gives you more outfit possibilities without requiring more clothes. Pair your favourite oversized tee with denim, layer a sweatshirt over a basic top or style relaxed trousers with sneakers for an effortless look. Don't be afraid to play with proportions, textures and accessories. Sometimes the simplest combinations make the strongest statements.",
      },
      { type: "h3", text: "5. Prioritise quality over quantity" },
      {
        type: "p",
        text: "A wardrobe that lasts is built with intention. Instead of constantly buying pieces you'll only wear once, pay attention to fabric, fit, finishing and durability. Choose clothing that holds its shape, feels good against your skin and can handle repeated wear. When you shop intentionally, every piece has a purpose.",
      },
      {
        type: "image",
        src: "/images/pages/blog-headphones.jpg",
        alt: "A model in a brown hoodie with headphones around her neck",
      },
      { type: "h2", text: "Invest in versatile pieces" },
      {
        type: "p",
        text: "A well-curated wardrobe starts with pieces that offer more than one styling possibility. Choose clothing that can be dressed up or down, paired with different accessories and worn across multiple occasions. Versatile clothing makes getting dressed easier, helps you get more value from your purchases and reduces the need to constantly buy new outfits. The goal is a wardrobe where every piece has a purpose and can be styled in more ways than one.",
      },
    ],
  },
  {
    slug: "hoodie-or-sweatshirt",
    title: "Hoodie or Sweatshirt? How to Pick Your Layer",
    date: "2026-11-12",
    excerpt:
      "Both keep you comfortable and both look good. The difference is in the details: how you'll wear it, where you're going and the statement you want to make.",
    image: "/images/home/hoodie-or-sweatshirt.png",
    imageAlt: "Two models in brown and navy hoodies sitting against a colour-blocked wall",
    body: [
      { type: "h2", text: "The short answer: own both." },
      {
        type: "p",
        text: "A hoodie and a sweatshirt do the same job, but they speak differently. The hood adds a relaxed, off-duty edge; the clean neckline of a sweatshirt reads a little sharper.",
      },
      { type: "h3", text: "Choose a hoodie when…" },
      {
        type: "p",
        text: "You want an easy, laid-back look. Hoodies work with wide-leg sweatpants, cargo trousers and denim, and they layer well under a jacket when the evening cools down.",
      },
      { type: "h3", text: "Choose a sweatshirt when…" },
      {
        type: "p",
        text: "You want something you can dress up. Throw a sweatshirt over a collared shirt, pair it with tailored trousers and it holds its own at brunch, the office or a night out.",
      },
      { type: "h3", text: "Get the fit right" },
      {
        type: "p",
        text: "Our pieces are cut oversized. For the full, slouchy shape, take your usual size; for a closer fit, size down. Check the size guide on each product page.",
      },
    ],
  },
  {
    slug: "ways-to-style-wide-leg-sweatpants",
    title: "Five Ways to Style Wide-Leg Sweatpants",
    date: "2026-11-20",
    excerpt:
      "Wide-leg sweatpants aren't just for staying in. With the right top and shoes, they go from Sunday reset to Saturday night.",
    image: "/images/pages/story-green.jpg",
    imageAlt: "Two models in white tops and green wide-leg sweatpants",
    body: [
      {
        type: "p",
        text: "The wide-leg sweatpant is the most versatile piece in your wardrobe. Here are five ways we wear ours.",
      },
      { type: "h3", text: "1. Clean and simple" },
      { type: "p", text: "A plain white tee and white sneakers. It works every time." },
      { type: "h3", text: "2. Matching set" },
      {
        type: "p",
        text: "Wear the hoodie in the same colour for a full tracksuit look that feels considered, not lazy.",
      },
      { type: "h3", text: "3. Cropped top, high waist" },
      {
        type: "p",
        text: "A fitted crop top balances the volume of the leg and shows off the waistband.",
      },
      { type: "h3", text: "4. Dressed up" },
      {
        type: "p",
        text: "A crisp shirt, a structured jacket and loafers. The contrast is the point.",
      },
      { type: "h3", text: "5. Colour play" },
      {
        type: "p",
        text: "Go bold on the bottom: royal blue, forest green or purple, and keep everything else neutral.",
      },
    ],
  },
  {
    slug: "a-care-routine-that-makes-clothes-last",
    title: "A Care Routine That Makes Your Clothes Last",
    date: "2026-12-02",
    excerpt:
      "The way you wash, dry and store your clothes decides how long they keep their colour and shape. A few small habits make a big difference.",
    image: "/images/pages/care-hero.jpg",
    imageAlt: "A white sweatshirt on a hanger being steamed",
    body: [
      {
        type: "p",
        text: "Good clothes deserve good care. These habits keep fleece soft, colours rich and prints sharp for longer.",
      },
      { type: "h3", text: "Wash less, wash cold" },
      {
        type: "p",
        text: "Most pieces don't need washing after every wear. When they do, a cold or cool cycle protects colour and stops shrinking.",
      },
      { type: "h3", text: "Inside out, always" },
      {
        type: "p",
        text: "Turning garments inside out protects prints and the outer face of the fabric from rubbing in the drum.",
      },
      { type: "h3", text: "Skip the dryer" },
      {
        type: "p",
        text: "Heat is the enemy of shape. Dry flat or on a hanger, out of direct sun to stop colours fading.",
      },
      {
        type: "p",
        text: "Want the full guide? Our Product Care page walks through every step.",
      },
    ],
  },
];

const DATE_LOCALES = { en: "en-GB", fr: "fr-FR", es: "es-ES" } as const;

/** "1 November 2026", "1 novembre 2026", "1 de noviembre de 2026". */
export const formatPostDate = (iso: string, locale: keyof typeof DATE_LOCALES = "en") =>
  new Intl.DateTimeFormat(DATE_LOCALES[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00`));

export const getPost = (slug: string) => POSTS.find((post) => post.slug === slug);
