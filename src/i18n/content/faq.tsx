import Link from "next/link";
import type { AccordionItem } from "@/components/pages/accordion";
import type { Locale } from "@/i18n/locales";
import { POLICY } from "@/data/site";

const linkClass = "text-brand underline underline-offset-4";

// The delivery wording in French and Spanish mirrors POLICY.lagosDelivery and
// POLICY.nationwideDelivery; change all three together.
const DELIVERY = {
  fr: { lagos: "le jour même ou le lendemain", nationwide: "3 à 5 jours ouvrés" },
  es: { lagos: "el mismo día o al día siguiente", nationwide: "de 3 a 5 días hábiles" },
};

const en: AccordionItem[] = [
  {
    question: "What is Retrorift?",
    answer:
      "Retrorift is a Lagos streetwear brand. We make hoodies, sweatpants, tees and statement pieces for people who dress to be seen: no basic fits, no playing safe.",
  },
  {
    question: "How can I place my order?",
    answer: (
      <>
        Pick your piece in the{" "}
        <Link href="/shop" className={linkClass}>
          shop
        </Link>
        , choose your size and colour, and add it to your bag. When you&apos;re ready, open the bag,
        check out and pay. You&apos;ll get an email confirming your order straight away.
      </>
    ),
  },
  {
    question: "How long does delivery take?",
    answer: (
      <>
        We offer {POLICY.lagosDelivery} delivery within Lagos; the rest of Nigeria usually takes{" "}
        {POLICY.nationwideDelivery} after your order is processed. See{" "}
        <Link href="/shipping-details" className={linkClass}>
          shipping details
        </Link>{" "}
        for more.
      </>
    ),
  },
  {
    question: "How do I track my order?",
    answer: (
      <>
        Use{" "}
        <Link href="/track-order" className={linkClass}>
          Track order
        </Link>{" "}
        at the top of any page with the order number from your confirmation email.
      </>
    ),
  },
  {
    question: "Can I return or exchange an item?",
    answer: (
      <>
        Yes. Unworn items with their tags on can be returned or exchanged within{" "}
        {POLICY.returnWindowDays} days of delivery. Start one on our{" "}
        <Link href="/returns-exchanges" className={linkClass}>
          returns page
        </Link>
        .
      </>
    ),
  },
  {
    question: "How do I find my size?",
    answer:
      "Every product page has a size guide with body measurements. Most of our hoodies and sweatpants are cut oversized, so size down if you prefer a closer fit.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "All the ways you can pay are shown at checkout. Payments go through a secure payment provider; we never see or store your full card details.",
  },
  {
    question: "Can I visit a physical store?",
    answer: (
      <>
        Yes, our Lagos store is open Monday to Saturday. Find the address and opening hours on the{" "}
        <Link href="/store-locator" className={linkClass}>
          store locator
        </Link>
        .
      </>
    ),
  },
  {
    question: "Do you sell wholesale?",
    answer: (
      <>
        We do. Buying more gets you more value. Tell us what you need on the{" "}
        <Link href="/wholesale" className={linkClass}>
          wholesale page
        </Link>{" "}
        and we&apos;ll send you a quote.
      </>
    ),
  },
];

const fr: AccordionItem[] = [
  {
    question: "Qu’est-ce que Retrorift ?",
    answer:
      "Retrorift est une marque de streetwear de Lagos. Nous créons des hoodies, des joggings, des t-shirts et des pièces fortes pour celles et ceux qui s’habillent pour être vus : pas de coupes basiques, pas de demi-mesure.",
  },
  {
    question: "Comment passer commande ?",
    answer: (
      <>
        Choisissez votre pièce dans la{" "}
        <Link href="/shop" className={linkClass}>
          boutique
        </Link>
        , sélectionnez la taille et la couleur, puis ajoutez-la à votre panier. Quand vous êtes
        prêt, ouvrez le panier, validez votre commande et payez. Vous recevrez aussitôt un e-mail de
        confirmation.
      </>
    ),
  },
  {
    question: "Quels sont les délais de livraison ?",
    answer: (
      <>
        À Lagos, nous livrons {DELIVERY.fr.lagos} ; pour le reste du Nigeria, comptez en général{" "}
        {DELIVERY.fr.nationwide} après le traitement de votre commande. Plus d’infos dans nos{" "}
        <Link href="/shipping-details" className={linkClass}>
          informations de livraison
        </Link>
        .
      </>
    ),
  },
  {
    question: "Comment suivre ma commande ?",
    answer: (
      <>
        Utilisez{" "}
        <Link href="/track-order" className={linkClass}>
          Suivre ma commande
        </Link>{" "}
        en haut de chaque page, avec le numéro indiqué dans votre e-mail de confirmation.
      </>
    ),
  },
  {
    question: "Puis-je retourner ou échanger un article ?",
    answer: (
      <>
        Oui. Les articles non portés, avec leurs étiquettes, peuvent être retournés ou échangés sous{" "}
        {POLICY.returnWindowDays} jours après la livraison. Lancez votre demande sur notre{" "}
        <Link href="/returns-exchanges" className={linkClass}>
          page retours
        </Link>
        .
      </>
    ),
  },
  {
    question: "Comment trouver ma taille ?",
    answer:
      "Chaque fiche produit propose un guide des tailles avec les mensurations. La plupart de nos hoodies et joggings ont une coupe oversize : prenez une taille en dessous si vous préférez un tombé plus ajusté.",
  },
  {
    question: "Quels moyens de paiement acceptez-vous ?",
    answer:
      "Tous les moyens de paiement disponibles s’affichent au moment de payer. Les paiements passent par un prestataire sécurisé : nous ne voyons ni ne conservons jamais vos coordonnées bancaires complètes.",
  },
  {
    question: "Puis-je me rendre en boutique ?",
    answer: (
      <>
        Oui, notre boutique de Lagos est ouverte du lundi au samedi. Retrouvez l’adresse et les
        horaires sur la page{" "}
        <Link href="/store-locator" className={linkClass}>
          Trouver la boutique
        </Link>
        .
      </>
    ),
  },
  {
    question: "Vendez-vous en gros ?",
    answer: (
      <>
        Oui. Plus vous achetez, plus vous économisez. Dites-nous ce qu’il vous faut sur la{" "}
        <Link href="/wholesale" className={linkClass}>
          page vente en gros
        </Link>{" "}
        et nous vous enverrons un devis.
      </>
    ),
  },
];

const es: AccordionItem[] = [
  {
    question: "¿Qué es Retrorift?",
    answer:
      "Retrorift es una marca de streetwear de Lagos. Hacemos sudaderas con capucha, pantalones de chándal, camisetas y prendas llamativas para quienes se visten para que los vean: nada de cortes básicos, nada de ir a lo seguro.",
  },
  {
    question: "¿Cómo hago un pedido?",
    answer: (
      <>
        Elige tu prenda en la{" "}
        <Link href="/shop" className={linkClass}>
          tienda
        </Link>
        , escoge la talla y el color y añádela a tu bolsa. Cuando estés listo, abre la bolsa,
        finaliza la compra y paga. Recibirás al momento un correo de confirmación del pedido.
      </>
    ),
  },
  {
    question: "¿Cuánto tarda el envío?",
    answer: (
      <>
        En Lagos entregamos {DELIVERY.es.lagos}; al resto de Nigeria suele tardar{" "}
        {DELIVERY.es.nationwide} desde que se procesa tu pedido. Consulta los{" "}
        <Link href="/shipping-details" className={linkClass}>
          detalles de envío
        </Link>{" "}
        para saber más.
      </>
    ),
  },
  {
    question: "¿Cómo sigo mi pedido?",
    answer: (
      <>
        Usa{" "}
        <Link href="/track-order" className={linkClass}>
          Seguir mi pedido
        </Link>{" "}
        en la parte superior de cualquier página con el número de pedido de tu correo de
        confirmación.
      </>
    ),
  },
  {
    question: "¿Puedo devolver o cambiar un artículo?",
    answer: (
      <>
        Sí. Los artículos sin usar y con sus etiquetas se pueden devolver o cambiar en un plazo de{" "}
        {POLICY.returnWindowDays} días desde la entrega. Empieza el trámite en nuestra{" "}
        <Link href="/returns-exchanges" className={linkClass}>
          página de devoluciones
        </Link>
        .
      </>
    ),
  },
  {
    question: "¿Cómo encuentro mi talla?",
    answer:
      "Cada página de producto incluye una guía de tallas con medidas corporales. La mayoría de nuestras sudaderas y pantalones de chándal tienen un corte oversize, así que elige una talla menos si prefieres un ajuste más ceñido.",
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer:
      "Todas las formas de pago disponibles aparecen al finalizar la compra. Los pagos se procesan a través de un proveedor de pagos seguro; nunca vemos ni guardamos los datos completos de tu tarjeta.",
  },
  {
    question: "¿Puedo visitar una tienda física?",
    answer: (
      <>
        Sí, nuestra tienda de Lagos abre de lunes a sábado. Encuentra la dirección y el horario en
        la página{" "}
        <Link href="/store-locator" className={linkClass}>
          Encuentra la tienda
        </Link>
        .
      </>
    ),
  },
  {
    question: "¿Venden al por mayor?",
    answer: (
      <>
        Sí. Cuanto más compras, más ahorras. Cuéntanos lo que necesitas en la{" "}
        <Link href="/wholesale" className={linkClass}>
          página de venta al por mayor
        </Link>{" "}
        y te enviaremos un presupuesto.
      </>
    ),
  },
];

export const FAQ: Record<Locale, AccordionItem[]> = { en, fr, es };
