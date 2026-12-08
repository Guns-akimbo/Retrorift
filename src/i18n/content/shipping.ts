import type { Locale } from "@/i18n/locales";

// Copy for the Shipping Details page in each language. The English is the Figma design's text.

export type ShippingCopy = {
  title: string;
  processing: string;
  available: { title: string; paras: string[] };
  preorder: { title: string; paras: string[]; collab: string[] };
  delivery: string;
  local: {
    title: string;
    pickupTitle: string;
    pickupText: string;
    storeLink: string;
    localTitle: string;
    lagosTitle: string;
    lagosText: string;
    outsideTitle: string;
    outsideText: string;
  };
  intl: { title: string; intro: string; customsTitle: string; customs: string[] };
  costs: { title: string; text: string };
  support: {
    title: string;
    subtitle: string;
    notice: string;
    contactBefore: string;
    orderNumber: string;
  };
};

export const SHIPPING_COPY: Record<Locale, ShippingCopy> = {
  en: {
    title: "SHIPPING, DELIVERIES & PICK UPS",
    processing: "Processing Times & Order Policy",
    available: {
      title: "Available Items",
      paras: [
        "Orders for in-stock items typically require 3–5 working days to process before dispatch. Please note that processing time is different from delivery time, which refers to the period it takes for your order to reach you after dispatch.",
        "Some products may require an additional 1–2 working days for processing. During sales, promotions, and periods of high order volume, processing may take 3–7 working days.",
        "Please note that weekends and public holidays are not counted as working days.",
      ],
    },
    preorder: {
      title: "Pre-Order Items",
      paras: [
        "Products labelled as Pre-Order typically require 7–14 working days to process. This additional time allows us to complete material sourcing, special fabrication, and other production techniques required for these items.",
        "Please remember that processing time is separate from delivery time. Weekends and public holidays are excluded from the processing period.",
      ],
      collab: [
        "For products created in collaboration with us and other brands, processing may take 7–30 working days. This timeline accounts for material sourcing, specialised fabrication, and other production requirements involved in creating collaborative pieces.",
        "Processing time does not include delivery time. Weekends and public holidays are not counted as working days.",
      ],
    },
    delivery: "Delivery Times & Shipping Policy",
    local: {
      title: "Local Orders",
      pickupTitle: "1. In-Store Pick-Up",
      pickupText:
        "Customers within Lagos can choose to collect their orders from our flagship store. Once your order is ready, you will receive an email and SMS notification with the necessary pick-up information.",
      storeLink: "View our store location here.",
      localTitle: "2. Local Deliveries",
      lagosTitle: "Within Lagos:",
      lagosText:
        "We offer same-day and next-day delivery within Lagos, depending on product availability and order readiness. Once your order has been dispatched, you will receive an email and SMS notification with your delivery details.",
      outsideTitle: "Outside Lagos (Within Nigeria):",
      outsideText:
        "Deliveries to locations outside Lagos typically take 3–5 working days. You will receive an email and SMS notification with your delivery details once your order has been dispatched.",
    },
    intl: {
      title: "International Orders",
      intro:
        "International shipments typically arrive within 5–10 working days from the shipping date.",
      customsTitle: "Customs Duties & Taxes",
      customs: [
        "International orders may attract customs duties and taxes imposed by the destination country's authorities. These charges are determined by the importing country and cannot be calculated or included in your order total at checkout.",
        "For further information about applicable charges, we recommend contacting your local customs office.",
        "Please note that Retrorift is not responsible for customs duties, taxes, or delays arising from customs inspections and clearance procedures.",
      ],
    },
    costs: {
      title: "Shipping Costs",
      text: "Shipping fees vary depending on your delivery location. The applicable shipping cost will be calculated and displayed at checkout before you complete your purchase.",
    },
    support: {
      title: "Customer Support",
      subtitle: "Dispatch & Delivery Notifications",
      notice:
        "You should receive a dispatch or delivery notification within the applicable processing and shipping timeframe.",
      contactBefore:
        "Should you fail to receive an update within the expected timeframe, please contact our support team at",
      orderNumber: "Kindly include your order number in your email so we can assist you promptly.",
    },
  },
  fr: {
    title: "LIVRAISON, EXPÉDITION ET RETRAIT",
    processing: "Délais de préparation et politique de commande",
    available: {
      title: "Articles disponibles",
      paras: [
        "Les commandes d'articles en stock demandent généralement 3 à 5 jours ouvrés de préparation avant l'expédition. Le délai de préparation est distinct du délai de livraison, qui correspond au temps nécessaire pour que votre commande vous parvienne une fois expédiée.",
        "Certains produits peuvent nécessiter 1 à 2 jours ouvrés de préparation supplémentaires. Pendant les soldes, les promotions et les périodes de forte affluence, la préparation peut prendre 3 à 7 jours ouvrés.",
        "Les week-ends et les jours fériés ne sont pas comptés comme jours ouvrés.",
      ],
    },
    preorder: {
      title: "Articles en précommande",
      paras: [
        "Les produits signalés « Précommande » demandent généralement 7 à 14 jours ouvrés de préparation. Ce délai supplémentaire nous permet de nous procurer les matières, de réaliser les finitions spéciales et les autres techniques de production nécessaires à ces articles.",
        "Rappelons que le délai de préparation est distinct du délai de livraison. Les week-ends et les jours fériés sont exclus de la période de préparation.",
      ],
      collab: [
        "Pour les produits créés en collaboration avec d'autres marques, la préparation peut prendre 7 à 30 jours ouvrés. Ce délai tient compte de l'approvisionnement en matières, de la fabrication spécifique et des autres étapes de production propres aux pièces en collaboration.",
        "Le délai de préparation n'inclut pas le délai de livraison. Les week-ends et les jours fériés ne sont pas comptés comme jours ouvrés.",
      ],
    },
    delivery: "Délais de livraison et politique d'expédition",
    local: {
      title: "Commandes au Nigeria",
      pickupTitle: "1. Retrait en boutique",
      pickupText:
        "Si vous êtes à Lagos, vous pouvez retirer votre commande dans notre boutique principale. Dès qu'elle est prête, vous recevez un e-mail et un SMS avec les informations nécessaires au retrait.",
      storeLink: "Voir l'adresse de notre boutique.",
      localTitle: "2. Livraisons au Nigeria",
      lagosTitle: "À Lagos :",
      lagosText:
        "Nous livrons le jour même ou le lendemain à Lagos, selon la disponibilité des produits et l'état de préparation de la commande. Dès que votre commande est expédiée, vous recevez un e-mail et un SMS avec les détails de livraison.",
      outsideTitle: "Hors de Lagos (au Nigeria) :",
      outsideText:
        "Les livraisons hors de Lagos prennent généralement 3 à 5 jours ouvrés. Vous recevez un e-mail et un SMS avec les détails de livraison dès que votre commande est expédiée.",
    },
    intl: {
      title: "Commandes internationales",
      intro:
        "Les envois internationaux arrivent généralement sous 5 à 10 jours ouvrés à compter de la date d'expédition.",
      customsTitle: "Droits de douane et taxes",
      customs: [
        "Les commandes internationales peuvent être soumises à des droits de douane et à des taxes fixés par les autorités du pays de destination. Ces frais sont déterminés par le pays importateur et ne peuvent pas être calculés ni inclus dans le total de votre commande au moment du paiement.",
        "Pour en savoir plus sur les frais applicables, nous vous conseillons de contacter le bureau de douane de votre pays.",
        "Retrorift n'est pas responsable des droits de douane, des taxes ni des retards liés aux contrôles et aux formalités de dédouanement.",
      ],
    },
    costs: {
      title: "Frais de livraison",
      text: "Les frais de livraison varient selon votre lieu de livraison. Le montant applicable est calculé et affiché au moment du paiement, avant que vous ne finalisiez votre achat.",
    },
    support: {
      title: "Service client",
      subtitle: "Notifications d'expédition et de livraison",
      notice:
        "Vous devriez recevoir une notification d'expédition ou de livraison dans les délais de préparation et de livraison applicables.",
      contactBefore:
        "Si vous n'avez reçu aucune nouvelle dans le délai prévu, contactez notre service client à l'adresse",
      orderNumber:
        "Merci d'indiquer votre numéro de commande dans votre e-mail pour que nous puissions vous aider rapidement.",
    },
  },
  es: {
    title: "ENVÍOS, ENTREGAS Y RECOGIDAS",
    processing: "Plazos de preparación y política de pedidos",
    available: {
      title: "Artículos disponibles",
      paras: [
        "Los pedidos de artículos en stock suelen necesitar de 3 a 5 días hábiles de preparación antes del envío. Ten en cuenta que el plazo de preparación es distinto del plazo de entrega, que es el tiempo que tarda tu pedido en llegarte una vez enviado.",
        "Algunos productos pueden necesitar de 1 a 2 días hábiles más de preparación. Durante rebajas, promociones y periodos de muchos pedidos, la preparación puede tardar de 3 a 7 días hábiles.",
        "Ten en cuenta que los fines de semana y los días festivos no cuentan como días hábiles.",
      ],
    },
    preorder: {
      title: "Artículos en preventa",
      paras: [
        "Los productos marcados como «Preventa» suelen necesitar de 7 a 14 días hábiles de preparación. Este tiempo adicional nos permite conseguir los materiales y completar la confección especial y demás técnicas de producción que requieren estos artículos.",
        "Recuerda que el plazo de preparación es independiente del plazo de entrega. Los fines de semana y los días festivos no se incluyen en el periodo de preparación.",
      ],
      collab: [
        "En los productos creados en colaboración con otras marcas, la preparación puede tardar de 7 a 30 días hábiles. Este plazo tiene en cuenta la obtención de materiales, la confección especializada y los demás requisitos de producción de las piezas en colaboración.",
        "El plazo de preparación no incluye el plazo de entrega. Los fines de semana y los días festivos no cuentan como días hábiles.",
      ],
    },
    delivery: "Plazos de entrega y política de envíos",
    local: {
      title: "Pedidos nacionales",
      pickupTitle: "1. Recogida en tienda",
      pickupText:
        "Si estás en Lagos, puedes recoger tu pedido en nuestra tienda principal. Cuando tu pedido esté listo, recibirás un correo electrónico y un SMS con la información necesaria para recogerlo.",
      storeLink: "Consulta aquí la ubicación de nuestra tienda.",
      localTitle: "2. Entregas nacionales",
      lagosTitle: "En Lagos:",
      lagosText:
        "Ofrecemos entrega en el mismo día o al día siguiente en Lagos, según la disponibilidad de los productos y el estado del pedido. Cuando tu pedido se haya enviado, recibirás un correo electrónico y un SMS con los datos de la entrega.",
      outsideTitle: "Fuera de Lagos (dentro de Nigeria):",
      outsideText:
        "Las entregas fuera de Lagos suelen tardar de 3 a 5 días hábiles. Recibirás un correo electrónico y un SMS con los datos de la entrega cuando tu pedido se haya enviado.",
    },
    intl: {
      title: "Pedidos internacionales",
      intro:
        "Los envíos internacionales suelen llegar en un plazo de 5 a 10 días hábiles desde la fecha de envío.",
      customsTitle: "Aranceles e impuestos",
      customs: [
        "Los pedidos internacionales pueden estar sujetos a aranceles e impuestos fijados por las autoridades del país de destino. Estos cargos los determina el país importador y no se pueden calcular ni incluir en el total de tu pedido al pagar.",
        "Para más información sobre los cargos aplicables, te recomendamos contactar con la oficina de aduanas de tu país.",
        "Ten en cuenta que Retrorift no se hace responsable de aranceles, impuestos ni retrasos derivados de las inspecciones y los trámites aduaneros.",
      ],
    },
    costs: {
      title: "Gastos de envío",
      text: "Los gastos de envío varían según el lugar de entrega. El coste aplicable se calcula y se muestra al pagar, antes de que completes tu compra.",
    },
    support: {
      title: "Atención al cliente",
      subtitle: "Avisos de envío y entrega",
      notice:
        "Deberías recibir un aviso de envío o de entrega dentro del plazo de preparación y envío correspondiente.",
      contactBefore:
        "Si no recibes ninguna novedad en el plazo previsto, contacta con nuestro equipo de atención al cliente en",
      orderNumber:
        "Incluye tu número de pedido en el correo para que podamos ayudarte cuanto antes.",
    },
  },
};
