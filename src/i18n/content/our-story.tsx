import type { ReactNode } from "react";
import type { Locale } from "@/i18n/locales";

type Copy = {
  lead: string;
  accent: string;
  intro: string;
  quote: string;
  elegance: string;
  elegance1: string;
  elegance2: string;
  discover: string;
  manifesto: ReactNode;
  confidence: string;
  founders: string;
  ceo: string;
  behind: string;
  presence: ReactNode;
  presenceBody: string;
};

const en: Copy = {
  lead: "Our",
  accent: "Story",
  intro:
    "No basic fits. No playing safe. Just streetwear made for those who know how to show up and stand out.",
  quote:
    "“Our modern-day hunger for more clothes and the latest trends, together with the premium we put on looking good, has undermined our self-esteem, our health, the environment, our finances, our morals – but we continue to be more ravenous than ever.”",
  elegance: "Sustainable Elegance",
  elegance1:
    "At Retrorift, we believe in creating fashion that feels as good as it looks. Our collections bring together timeless designs, quality craftsmanship and carefully selected fabrics to create pieces you’ll love wearing again and again.",
  elegance2:
    "From everyday essentials to statement pieces, every collection is curated to celebrate individuality, comfort and effortless style.",
  discover: "Discover our collections",
  manifesto: (
    <>
      Your style. Your rules. Your statement.
      <br />
      Built different. Worn loud.
    </>
  ),
  confidence:
    "Fashion should inspire confidence, celebrate individuality, and make every person feel comfortable in their own style. We are committed to creating meaningful fashion experiences through quality, creativity, and timeless design.",
  founders: "Meet Our Founders",
  ceo: "CEO",
  behind:
    "Behind every fashion brand is a story, a vision, and a love for style that inspires everything it creates. For us, fashion is more than putting outfits together; it’s about self-expression, confidence, creativity and finding joy in the little details that make every look unique.",
  presence: (
    <>
      Not just another fit.
      <br />
      It’s a whole presence.
    </>
  ),
  presenceBody:
    "We believe style is more than what you wear; it’s an expression of who you are. Built around individuality, comfort and a love for street culture, we’re creating pieces that let you show up, stand out and stay true to your own style.",
};

const fr: Copy = {
  lead: "Notre",
  accent: "histoire",
  intro:
    "Pas de coupes basiques. Pas de demi-mesure. Juste du streetwear pensé pour celles et ceux qui savent se montrer et se démarquer.",
  quote:
    "« Notre soif moderne de vêtements et de tendances, alliée à l’importance que nous accordons à notre apparence, a miné notre estime de soi, notre santé, l’environnement, nos finances, notre morale – et pourtant, nous en voulons toujours plus. »",
  elegance: "Une élégance durable",
  elegance1:
    "Chez Retrorift, nous voulons une mode aussi agréable à porter qu’à regarder. Nos collections réunissent des lignes intemporelles, un savoir-faire de qualité et des tissus choisis avec soin, pour des pièces que vous aurez envie de porter encore et encore.",
  elegance2:
    "Des essentiels du quotidien aux pièces fortes, chaque collection est pensée pour célébrer l’individualité, le confort et un style naturel.",
  discover: "Découvrir nos collections",
  manifesto: (
    <>
      Ton style. Tes règles. Ton message.
      <br />
      Pensé autrement. Porté fort.
    </>
  ),
  confidence:
    "La mode doit donner confiance, célébrer l’individualité et permettre à chacun de se sentir bien dans son style. Nous nous engageons à créer des expériences de mode qui ont du sens, grâce à la qualité, à la créativité et à un design intemporel.",
  founders: "Nos fondateurs",
  ceo: "PDG",
  behind:
    "Derrière chaque marque de mode, il y a une histoire, une vision et un amour du style qui inspire tout ce qu’elle crée. Pour nous, la mode ne se résume pas à assembler des tenues : c’est une façon de s’exprimer, d’avoir confiance en soi, de créer et de savourer les petits détails qui rendent chaque look unique.",
  presence: (
    <>
      Pas juste une tenue de plus.
      <br />
      Toute une présence.
    </>
  ),
  presenceBody:
    "Pour nous, le style va au-delà de ce que l’on porte : il exprime qui l’on est. Guidés par l’individualité, le confort et l’amour de la culture street, nous créons des pièces qui vous permettent de vous montrer, de vous démarquer et de rester fidèle à votre style.",
};

const es: Copy = {
  lead: "Nuestra",
  accent: "historia",
  intro:
    "Nada de cortes básicos. Nada de ir a lo seguro. Solo streetwear hecho para quienes saben dejarse ver y destacar.",
  quote:
    "«Nuestra hambre moderna de más ropa y de las últimas tendencias, junto con la importancia que damos a lucir bien, ha minado nuestra autoestima, nuestra salud, el medio ambiente, nuestras finanzas y nuestra moral, pero seguimos más voraces que nunca».",
  elegance: "Elegancia sostenible",
  elegance1:
    "En Retrorift creemos en una moda que se siente tan bien como se ve. Nuestras colecciones combinan diseños atemporales, una confección de calidad y tejidos seleccionados con cuidado para crear prendas que te encantará llevar una y otra vez.",
  elegance2:
    "De los básicos del día a día a las prendas más llamativas, cada colección está pensada para celebrar la individualidad, la comodidad y un estilo natural.",
  discover: "Descubre nuestras colecciones",
  manifesto: (
    <>
      Tu estilo. Tus reglas. Tu sello.
      <br />
      Hecho diferente. Llevado a lo grande.
    </>
  ),
  confidence:
    "La moda debe inspirar confianza, celebrar la individualidad y hacer que cada persona se sienta cómoda con su propio estilo. Nos comprometemos a crear experiencias de moda con sentido a través de la calidad, la creatividad y el diseño atemporal.",
  founders: "Conoce a nuestros fundadores",
  ceo: "CEO",
  behind:
    "Detrás de cada marca de moda hay una historia, una visión y un amor por el estilo que inspira todo lo que crea. Para nosotros, la moda es más que combinar prendas: es expresarse, tener confianza, crear y disfrutar de los pequeños detalles que hacen único cada look.",
  presence: (
    <>
      No es un look más.
      <br />
      Es toda una presencia.
    </>
  ),
  presenceBody:
    "Creemos que el estilo es más que lo que llevas: es una expresión de quién eres. Con la individualidad, la comodidad y el amor por la cultura urbana como base, creamos prendas que te permiten dejarte ver, destacar y ser fiel a tu propio estilo.",
};

export const OUR_STORY: Record<Locale, Copy> = { en, fr, es };
