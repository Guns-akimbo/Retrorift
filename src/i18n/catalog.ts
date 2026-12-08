import type { Locale } from "@/i18n/locales";

// French and Spanish copy for product descriptions, details and colour names.
// Product names stay as they are (they're the brand's names). Anything missing falls back to English.
// CONFIRM: have a native speaker check these before launch.

type ProductCopy = { description: string; details: string[] };

const COLOURS: Record<Exclude<Locale, "en">, Record<string, string>> = {
  fr: {
    Purple: "Violet",
    "Forest Green": "Vert forêt",
    Sand: "Sable",
    "Royal Blue": "Bleu roi",
    Black: "Noir",
    Cocoa: "Cacao",
    Brown: "Marron",
    "Candy Pink": "Rose bonbon",
    Mixed: "Assortis",
    "Black & Cream": "Noir et crème",
    Burgundy: "Bordeaux",
    Cream: "Crème",
    "Mid Wash": "Délavé moyen",
    "Heather Grey": "Gris chiné",
    Grey: "Gris",
    Navy: "Marine",
    Olive: "Olive",
    "Monochrome Maze": "Labyrinthe monochrome",
    "Red Patchwork": "Patchwork rouge",
    "Mudcloth Brown": "Bogolan marron",
    "Sunset Patchwork": "Patchwork coucher de soleil",
  },
  es: {
    Purple: "Morado",
    "Forest Green": "Verde bosque",
    Sand: "Arena",
    "Royal Blue": "Azul real",
    Black: "Negro",
    Cocoa: "Cacao",
    Brown: "Marrón",
    "Candy Pink": "Rosa chicle",
    Mixed: "Surtido",
    "Black & Cream": "Negro y crema",
    Burgundy: "Burdeos",
    Cream: "Crema",
    "Mid Wash": "Lavado medio",
    "Heather Grey": "Gris jaspeado",
    Grey: "Gris",
    Navy: "Azul marino",
    Olive: "Oliva",
    "Monochrome Maze": "Laberinto monocromo",
    "Red Patchwork": "Patchwork rojo",
    "Mudcloth Brown": "Bogolán marrón",
    "Sunset Patchwork": "Patchwork atardecer",
  },
};

const PRODUCTS: Record<Exclude<Locale, "en">, Record<string, ProductCopy>> = {
  fr: {
    "wide-leg-sweatpants": {
      description:
        "Notre pantalon de jogging large signature : une coupe décontractée qui frôle le sol et va aussi bien avec un t-shirt net qu’avec un hoodie.",
      details: [
        "Coupe large et décontractée",
        "Taille élastiquée avec cordon",
        "Poches latérales",
        "À porter avec le Boxy Tee pour le look complet",
      ],
    },
    "heavyweight-hoodie": {
      description:
        "Un hoodie ample aux épaules tombantes, en molleton gratté épais. Fait pour devenir votre pièce la plus portée.",
      details: [
        "Coupe oversize, épaules tombantes",
        "Capuche doublée",
        "Poche kangourou",
        "Poignets et bas côtelés",
      ],
    },
    "everyday-tracksuit-set": {
      description:
        "Un hoodie et un pantalon de jogging large, faits pour être portés ensemble. Une seule décision, une tenue complète.",
      details: ["Hoodie et pantalon inclus", "Coupe décontractée", "Taille à cordon"],
    },
    "rift-tracksuit-pink": {
      description: "Hoodie zippé et pantalon assorti, avec le logo Retrorift le long de la jambe.",
      details: ["Hoodie zippé", "Logo imprimé sur chaque jambe", "Bas élastiqués"],
    },
    "fleece-joggers": {
      description: "Un jogging doux au revers gratté, à jambe décontractée et bas élastiqués.",
      details: ["Jambe décontractée", "Bas élastiqués", "Taille à cordon", "Poches latérales"],
    },
    "lounge-shorts": {
      description:
        "Un short en molleton au-dessus du genou, pour les jours chauds et les week-ends tranquilles.",
      details: ["Longueur au-dessus du genou", "Taille à cordon", "Poches latérales"],
    },
    "boxy-tee": {
      description: "Un t-shirt épais et carré au col côtelé. La base de toutes vos tenues.",
      details: ["Coupe carrée, longueur courte", "Col côtelé épais", "Épaules tombantes"],
    },
    "checkerboard-crochet-set": {
      description: "Crop top et jupe longue en crochet, dans un damier noir et crème affirmé.",
      details: ["Crop top et jupe longue", "Maille crochet ajourée", "Larges manches évasées"],
    },
    "maze-knit-turtleneck": {
      description:
        "Un col roulé oversize en maille graphique labyrinthe. À porter avec un pantalon tailleur.",
      details: ["Coupe oversize", "Col roulé côtelé épais", "Maille jacquard graphique"],
    },
    "cream-crew-sweater": {
      description:
        "Un pull col rond tout doux qui laisse dépasser le col. Facile sur une chemise ou seul.",
      details: ["Coupe classique", "Col, poignets et bas côtelés"],
    },
    "denim-jorts": {
      description: "Un short en jean long et ample qui tombe sous le genou.",
      details: ["Ample, sous le genou", "Cinq poches", "Fermeture bouton et zip"],
    },
    "oversized-sweatshirt": {
      description: "Un sweat col rond ample, avec de l’aisance pour bouger.",
      details: ["Coupe oversize", "Col, poignets et bas côtelés", "Intérieur molleton gratté"],
    },
    "crop-tank": {
      description: "Un t-shirt court et ajusté qui équilibre les bas amples.",
      details: ["Ajusté, longueur courte", "Manches courtes"],
    },
    "classic-crew-sweatshirt": {
      description:
        "Un sweat col rond épais avec poche kangourou, en cinq couleurs faciles à porter.",
      details: [
        "Coupe décontractée, épaules tombantes",
        "Poche kangourou",
        "Col, poignets et bas côtelés",
      ],
    },
    "cropped-tee": {
      description: "Un t-shirt court et carré qui s’arrête pile à la taille des bas taille haute.",
      details: ["Coupe carrée et courte", "Manches courtes", "Jersey de coton épais"],
    },
    "cuffed-joggers": {
      description: "Un jogging ample avec taille à cordon et chevilles resserrées.",
      details: ["Jambe ample", "Bas élastiqués", "Taille à cordon", "Poches latérales"],
    },
    "cross-camo-pant": {
      description:
        "Un pantalon large à jambe droite, aux imprimés audacieux et à poche cargo contrastée. Un best-seller en boutique.",
      details: [
        "Jambe droite décontractée",
        "Poche cargo contrastée",
        "Taille élastiquée à cordon",
        "Mélangez les motifs dans une même commande",
      ],
    },
  },
  es: {
    "wide-leg-sweatpants": {
      description:
        "Nuestro pantalón de chándal ancho de siempre: un corte holgado que roza el suelo y queda igual de bien con una camiseta que con una sudadera.",
      details: [
        "Corte ancho y holgado",
        "Cintura elástica con cordón",
        "Bolsillos laterales",
        "Combínalo con la Boxy Tee para el look completo",
      ],
    },
    "heavyweight-hoodie": {
      description:
        "Una sudadera con capucha amplia y hombros caídos, en felpa cepillada gruesa. Hecha para ser tu prenda más usada.",
      details: [
        "Corte oversize, hombros caídos",
        "Capucha forrada",
        "Bolsillo canguro",
        "Puños y bajo de canalé",
      ],
    },
    "everyday-tracksuit-set": {
      description:
        "Sudadera con capucha y pantalón ancho, hechos para llevarse juntos. Una sola decisión, un conjunto completo.",
      details: ["Sudadera y pantalón incluidos", "Corte holgado", "Cintura con cordón"],
    },
    "rift-tracksuit-pink": {
      description:
        "Sudadera con cremallera y pantalón a juego, con el logo de Retrorift a lo largo de la pierna.",
      details: ["Sudadera con cremallera", "Logo estampado en cada pierna", "Puños elásticos"],
    },
    "fleece-joggers": {
      description: "Joggers suaves con interior cepillado, pierna holgada y puños elásticos.",
      details: ["Pierna holgada", "Puños elásticos", "Cintura con cordón", "Bolsillos laterales"],
    },
    "lounge-shorts": {
      description:
        "Shorts de felpa por encima de la rodilla, para días de calor y fines de semana tranquilos.",
      details: ["Largo por encima de la rodilla", "Cintura con cordón", "Bolsillos laterales"],
    },
    "boxy-tee": {
      description: "Una camiseta gruesa y cuadrada con cuello de canalé. La base de todo.",
      details: ["Corte cuadrado y corto", "Cuello de canalé grueso", "Hombros caídos"],
    },
    "checkerboard-crochet-set": {
      description: "Top corto y falda larga de ganchillo, en un llamativo cuadro negro y crema.",
      details: [
        "Top corto y falda larga",
        "Punto de ganchillo calado",
        "Mangas anchas acampanadas",
      ],
    },
    "maze-knit-turtleneck": {
      description:
        "Un jersey de cuello alto oversize en punto gráfico de laberinto. Llévalo con pantalón de vestir.",
      details: ["Corte oversize", "Cuello alto de canalé grueso", "Punto jacquard gráfico"],
    },
    "cream-crew-sweater": {
      description:
        "Un jersey suave de cuello redondo que deja asomar el cuello de la camisa. Fácil con camisa o solo.",
      details: ["Corte regular", "Cuello, puños y bajo de canalé"],
    },
    "denim-jorts": {
      description: "Bermudas vaqueras largas y anchas que caen por debajo de la rodilla.",
      details: [
        "Anchas, por debajo de la rodilla",
        "Cinco bolsillos",
        "Cierre de botón y cremallera",
      ],
    },
    "oversized-sweatshirt": {
      description: "Una sudadera de cuello redondo amplia, con espacio para moverte.",
      details: ["Corte oversize", "Cuello, puños y bajo de canalé", "Interior de felpa cepillada"],
    },
    "crop-tank": {
      description: "Una camiseta corta y ajustada que equilibra los pantalones anchos.",
      details: ["Ajustada, largo corto", "Manga corta"],
    },
    "classic-crew-sweatshirt": {
      description:
        "Una sudadera gruesa de cuello redondo con bolsillo canguro, en cinco colores fáciles de llevar.",
      details: [
        "Corte holgado, hombros caídos",
        "Bolsillo canguro",
        "Cuello, puños y bajo de canalé",
      ],
    },
    "cropped-tee": {
      description:
        "Una camiseta corta y cuadrada que llega justo a la cintura de los pantalones de tiro alto.",
      details: ["Corte cuadrado y corto", "Manga corta", "Punto de algodón grueso"],
    },
    "cuffed-joggers": {
      description: "Joggers amplios con cintura de cordón y tobillos ajustados.",
      details: ["Pierna ancha", "Puños elásticos", "Cintura con cordón", "Bolsillos laterales"],
    },
    "cross-camo-pant": {
      description:
        "Un pantalón ancho de pierna recta con estampados llamativos y bolsillo cargo en contraste. Un éxito de ventas en tiendas.",
      details: [
        "Pierna recta holgada",
        "Bolsillo cargo en contraste",
        "Cintura elástica con cordón",
        "Mezcla diseños en un mismo pedido",
      ],
    },
  },
};

// Product names. Kept short and shop-like; the English name stays the product's identity in orders.
const NAMES: Record<Exclude<Locale, "en">, Record<string, string>> = {
  fr: {
    "wide-leg-sweatpants": "Jogging jambe large",
    "heavyweight-hoodie": "Hoodie épais",
    "everyday-tracksuit-set": "Survêtement du quotidien",
    "rift-tracksuit-pink": "Survêtement logo Rift",
    "fleece-joggers": "Jogging molleton",
    "lounge-shorts": "Short détente",
    "boxy-tee": "T-shirt carré",
    "checkerboard-crochet-set": "Ensemble crochet damier",
    "maze-knit-turtleneck": "Col roulé maille labyrinthe",
    "cream-crew-sweater": "Pull col rond crème",
    "denim-jorts": "Bermuda en jean",
    "oversized-sweatshirt": "Sweat oversize",
    "crop-tank": "T-shirt court",
    "classic-crew-sweatshirt": "Sweat col rond classique",
    "cropped-tee": "T-shirt court carré",
    "cuffed-joggers": "Jogging resserré",
    "cross-camo-pant": "Pantalon Cross Camo",
  },
  es: {
    "wide-leg-sweatpants": "Pantalón de chándal ancho",
    "heavyweight-hoodie": "Sudadera con capucha gruesa",
    "everyday-tracksuit-set": "Chándal de diario",
    "rift-tracksuit-pink": "Chándal con logo Rift",
    "fleece-joggers": "Joggers de felpa",
    "lounge-shorts": "Shorts de estar por casa",
    "boxy-tee": "Camiseta boxy",
    "checkerboard-crochet-set": "Conjunto de ganchillo a cuadros",
    "maze-knit-turtleneck": "Cuello alto de punto laberinto",
    "cream-crew-sweater": "Jersey crema de cuello redondo",
    "denim-jorts": "Bermudas vaqueras",
    "oversized-sweatshirt": "Sudadera oversize",
    "crop-tank": "Camiseta corta",
    "classic-crew-sweatshirt": "Sudadera clásica de cuello redondo",
    "cropped-tee": "Camiseta corta boxy",
    "cuffed-joggers": "Joggers con puños",
    "cross-camo-pant": "Pantalón Cross Camo",
  },
};

/** A product's name in the shopper's language. */
export const productName = (locale: Locale, product: { slug: string; name: string }) =>
  locale === "en" ? product.name : (NAMES[locale][product.slug] ?? product.name);

/** A colour name in the shopper's language (the English name stays the key in the bag). */
export const colourName = (locale: Locale, name: string) =>
  locale === "en" ? name : (COLOURS[locale][name] ?? name);

/** A product's description and detail bullets in the shopper's language. */
export function productCopy(
  locale: Locale,
  product: { slug: string; description: string; details: string[] },
): ProductCopy {
  const copy = locale === "en" ? undefined : PRODUCTS[locale][product.slug];
  return copy ?? { description: product.description, details: product.details };
}
