import type { Locale } from "@/i18n/locales";

// Copy for the Product Care page in each language. Tips follow the page's TIPS order.

export type ProductCareCopy = {
  lead: string;
  accent: string;
  intro: string;
  heroAlt: string;
  caption: string;
  tipsTitle: string;
  tips: { title: string; text: string; alt: string }[];
  labelTitle: string;
  labelText: string;
  bannerAlt: string;
  bannerTitle: string;
  bannerText: string;
  cta: string;
};

export const PRODUCT_CARE_COPY: Record<Locale, ProductCareCopy> = {
  en: {
    lead: "Make it",
    accent: "last.",
    intro: "Good clothes deserve good care.",
    heroAlt: "A white sweatshirt on a hanger being steamed",
    caption:
      "A little care goes a long way. Learn how to keep your favourite pieces looking fresh, feeling good and lasting longer.",
    tipsTitle: "Quick care tips",
    tips: [
      {
        title: "Sort Your Colours",
        text: "Separate lights, darks and colours.",
        alt: "Folded tees, hoodies and shorts sorted by colour",
      },
      {
        title: "Turn Inside Out",
        text: "Protect prints, graphics and fabric surfaces before washing.",
        alt: "Hands turning a printed burgundy sweatshirt inside out",
      },
      {
        title: "Wash With Care",
        text: "Use the recommended wash cycle and avoid excessive detergent.",
        alt: "A washing machine with folded clothes and detergent on top",
      },
      {
        title: "Air Dry When Possible",
        text: "Reduce heat exposure and help preserve your clothes' shape.",
        alt: "Clothes hanging on a wooden rail in a bright room",
      },
      {
        title: "Iron With Caution",
        text: "Check the care label and avoid ironing directly over prints.",
        alt: "Steam rising from an iron on a patterned ironing board",
      },
      {
        title: "Store Them Properly",
        text: "Fold or hang your pieces neatly and keep them in a clean, dry space.",
        alt: "Folded sweatshirts stacked on a wooden shelf",
      },
    ],
    labelTitle: "Read the label.",
    labelText:
      "Every garment is different. Always check the care label for specific washing, drying and ironing instructions.",
    bannerAlt: "A model in a black tee and denim shorts sitting against a grey wall",
    bannerTitle: "Wear it. Love it. Keep it fresh.",
    bannerText:
      "Taking care of your clothes is part of owning your style. From how you wash and dry them to how you store them, every little detail makes a difference.",
    cta: "Discover our collections",
  },
  fr: {
    lead: "Faites-les",
    accent: "durer.",
    intro: "Les beaux vêtements méritent qu'on en prenne soin.",
    heroAlt: "Un sweat blanc sur un cintre, défroissé à la vapeur",
    caption:
      "Un peu d'attention change tout. Découvrez comment garder vos pièces préférées fraîches, agréables à porter et durables.",
    tipsTitle: "Conseils d'entretien express",
    tips: [
      {
        title: "Triez vos couleurs",
        text: "Séparez le clair, le foncé et les couleurs.",
        alt: "T-shirts, sweats à capuche et shorts pliés, triés par couleur",
      },
      {
        title: "Retournez vos vêtements",
        text: "Protégez les imprimés, les motifs et la surface du tissu avant le lavage.",
        alt: "Des mains retournant un sweat bordeaux imprimé",
      },
      {
        title: "Lavez avec soin",
        text: "Choisissez le cycle de lavage recommandé et évitez l'excès de lessive.",
        alt: "Un lave-linge avec des vêtements pliés et de la lessive posés dessus",
      },
      {
        title: "Séchez à l'air libre si possible",
        text: "Limitez l'exposition à la chaleur pour préserver la forme de vos vêtements.",
        alt: "Des vêtements suspendus à une tringle en bois dans une pièce lumineuse",
      },
      {
        title: "Repassez avec précaution",
        text: "Vérifiez l'étiquette d'entretien et évitez de repasser directement sur les imprimés.",
        alt: "De la vapeur s'échappant d'un fer posé sur une planche à repasser à motifs",
      },
      {
        title: "Rangez-les correctement",
        text: "Pliez ou suspendez soigneusement vos pièces et gardez-les dans un endroit propre et sec.",
        alt: "Des sweats pliés empilés sur une étagère en bois",
      },
    ],
    labelTitle: "Lisez l'étiquette.",
    labelText:
      "Chaque vêtement est différent. Consultez toujours l'étiquette d'entretien pour les consignes de lavage, de séchage et de repassage.",
    bannerAlt: "Un mannequin en t-shirt noir et short en jean assis contre un mur gris",
    bannerTitle: "Portez-le. Aimez-le. Gardez-le impeccable.",
    bannerText:
      "Prendre soin de ses vêtements fait partie de son style. De la façon de les laver et de les sécher à la manière de les ranger, chaque détail compte.",
    cta: "Découvrir nos collections",
  },
  es: {
    lead: "Haz que",
    accent: "dure.",
    intro: "La buena ropa merece un buen cuidado.",
    heroAlt: "Una sudadera blanca en una percha mientras se plancha al vapor",
    caption:
      "Un poco de cuidado marca la diferencia. Aprende a mantener tus prendas favoritas como nuevas, cómodas y duraderas.",
    tipsTitle: "Consejos rápidos de cuidado",
    tips: [
      {
        title: "Separa los colores",
        text: "Separa la ropa clara, la oscura y la de color.",
        alt: "Camisetas, sudaderas con capucha y pantalones cortos doblados y ordenados por color",
      },
      {
        title: "Dales la vuelta",
        text: "Protege los estampados, los gráficos y la superficie del tejido antes de lavar.",
        alt: "Unas manos dando la vuelta a una sudadera burdeos estampada",
      },
      {
        title: "Lava con cuidado",
        text: "Usa el programa de lavado recomendado y no te pases con el detergente.",
        alt: "Una lavadora con ropa doblada y detergente encima",
      },
      {
        title: "Seca al aire cuando puedas",
        text: "Reduce la exposición al calor y ayuda a conservar la forma de tu ropa.",
        alt: "Ropa colgada en una barra de madera en una habitación luminosa",
      },
      {
        title: "Plancha con precaución",
        text: "Revisa la etiqueta de cuidado y evita planchar directamente sobre los estampados.",
        alt: "Vapor saliendo de una plancha sobre una tabla de planchar estampada",
      },
      {
        title: "Guárdalas bien",
        text: "Dobla o cuelga tus prendas con cuidado y guárdalas en un lugar limpio y seco.",
        alt: "Sudaderas dobladas y apiladas en un estante de madera",
      },
    ],
    labelTitle: "Lee la etiqueta.",
    labelText:
      "Cada prenda es distinta. Revisa siempre la etiqueta de cuidado para ver las instrucciones de lavado, secado y planchado.",
    bannerAlt:
      "Un modelo con camiseta negra y pantalones cortos vaqueros sentado junto a una pared gris",
    bannerTitle: "Llévala. Disfrútala. Mantenla como nueva.",
    bannerText:
      "Cuidar tu ropa es parte de tener estilo propio. Desde cómo la lavas y la secas hasta cómo la guardas, cada detalle cuenta.",
    cta: "Descubre nuestras colecciones",
  },
};
