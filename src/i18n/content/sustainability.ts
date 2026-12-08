import type { Locale } from "@/i18n/locales";

// Copy for the Sustainability page in each language. The English is the Figma design's text.

export type SustainabilityCopy = {
  title: string;
  intro: string[];
  wheelAlt: string;
  performanceTitle: string;
  performance: string[];
  photoAlt: string;
  careTitle: string;
  careText: string;
  communityTitle: string;
  communityText: string;
  ceoAlt: string;
  quote: string;
  ceoRole: string;
};

export const SUSTAINABILITY_COPY: Record<Locale, SustainabilityCopy> = {
  en: {
    title: "Sustainability at Retrorift",
    intro: [
      "We acknowledge that the fashion and textile industry is not inherently sustainable. In fact, the idea of a “sustainable fashion brand” can seem contradictory.",
      "Ideally, the most sustainable choice would be to stop producing new clothes altogether. However, we understand that this is not realistic. Fashion plays an important role in our everyday lives, and the textile industry is one of the largest industries in the world, providing livelihoods for millions of people.",
      "At Retrorift, we are committed to making continuous improvements by adopting more sustainable practices that reduce the environmental impact of our production and daily operations.",
      "We are always exploring better fabric options and more responsible production methods. Our journey involves constant learning, growth, and a commitment to doing better. Above all, we believe in being transparent and honest with our customers. We will never make misleading sustainability claims or use environmental responsibility as a marketing gimmick.",
    ],
    wheelAlt:
      "The pillars of a great fashion product: Style (does it align with the brand's aesthetic and current fashion trends?), Performance (does it deliver on quality, durability, comfort and value?) and Impact (does the material and production process minimise environmental impact and support responsible fashion?)",
    performanceTitle: "Product Performance",
    performance: [
      "Every product from our brand is expected to meet customer expectations and comply with our Performance Standards for Raw Materials and Finished Products. These standards help ensure that products remain durable under different environmental conditions and that materials do not cause unwanted reactions during the manufacturing process.",
      "To maintain our high standards of craftsmanship, we use an internal framework called “Style, Performance and Impact.” This framework guides the development of every product across our brands while informing decisions about environmentally responsible materials and investments in material innovation.",
    ],
    photoAlt: "A model standing still while two people walk past in motion blur",
    careTitle: "Creating Products with Care",
    careText:
      "We are committed to exploring innovative materials and adopting more responsible production methods. Our approach focuses on reducing waste and pollution, extending the life of our products, and supporting practices that help protect and restore the natural environment.",
    communityTitle: "Supporting Our Communities",
    communityText:
      "We are committed to strengthening the communities where our employees live and work. We also strive to equip our supply chain partners with the resources, knowledge, and support they need to grow and thrive in the regions where we operate.",
    ceoAlt: "Blessing Friday, Chief Executive Officer of Retrorift, smiling in a burgundy suit",
    quote:
      "Through thoughtful design, innovative materials, and more responsible sourcing, we are bringing together timeless style and modern creativity to shape fashion that evolves with changing trends while staying true to our brand identity.",
    ceoRole: "Chief Executive Officer",
  },
  fr: {
    title: "La durabilité chez Retrorift",
    intro: [
      "Nous le reconnaissons : l'industrie de la mode et du textile n'est pas durable par nature. L'idée même d'une « marque de mode durable » peut sembler contradictoire.",
      "Dans l'idéal, le choix le plus durable serait de ne plus produire de vêtements neufs du tout. Mais nous savons que ce n'est pas réaliste. La mode tient une place importante dans notre quotidien, et l'industrie textile, l'une des plus grandes au monde, fait vivre des millions de personnes.",
      "Chez Retrorift, nous nous engageons à progresser en continu en adoptant des pratiques plus durables qui réduisent l'impact environnemental de notre production et de nos activités quotidiennes.",
      "Nous cherchons sans cesse de meilleures matières et des méthodes de production plus responsables. Notre démarche repose sur l'apprentissage permanent, le progrès et la volonté de mieux faire. Avant tout, nous tenons à être transparents et honnêtes avec nos clients. Nous ne ferons jamais d'allégations trompeuses en matière de durabilité et n'utiliserons jamais la responsabilité environnementale comme argument marketing.",
    ],
    wheelAlt:
      "Les piliers d'un bon produit de mode : Style (correspond-il à l'esthétique de la marque et aux tendances actuelles ?), Performance (offre-t-il qualité, durabilité, confort et rapport qualité-prix ?) et Impact (sa matière et son mode de production limitent-ils l'impact environnemental et soutiennent-ils une mode responsable ?)",
    performanceTitle: "Performance des produits",
    performance: [
      "Chaque produit de notre marque doit répondre aux attentes de nos clients et respecter nos normes de performance pour les matières premières et les produits finis. Ces normes garantissent que les produits restent résistants dans différentes conditions et que les matières ne provoquent pas de réactions indésirables pendant la fabrication.",
      "Pour maintenir un haut niveau de savoir-faire, nous utilisons un cadre interne appelé « Style, Performance et Impact ». Il guide le développement de chaque produit de nos marques et éclaire nos choix de matières respectueuses de l'environnement ainsi que nos investissements dans l'innovation textile.",
    ],
    photoAlt: "Un mannequin immobile tandis que deux personnes passent, floues, en mouvement",
    careTitle: "Créer des produits avec soin",
    careText:
      "Nous nous engageons à explorer des matières innovantes et à adopter des méthodes de production plus responsables. Notre approche vise à réduire les déchets et la pollution, à prolonger la durée de vie de nos produits et à soutenir des pratiques qui aident à protéger et à restaurer l'environnement naturel.",
    communityTitle: "Soutenir nos communautés",
    communityText:
      "Nous nous engageons à renforcer les communautés où nos employés vivent et travaillent. Nous nous efforçons aussi de donner à nos partenaires de la chaîne d'approvisionnement les ressources, les connaissances et le soutien dont ils ont besoin pour se développer dans les régions où nous sommes présents.",
    ceoAlt: "Blessing Friday, directrice générale de Retrorift, souriante en costume bordeaux",
    quote:
      "Grâce à un design réfléchi, à des matières innovantes et à un approvisionnement plus responsable, nous réunissons style intemporel et créativité moderne pour façonner une mode qui évolue avec les tendances tout en restant fidèle à l'identité de notre marque.",
    ceoRole: "Directrice générale",
  },
  es: {
    title: "Sostenibilidad en Retrorift",
    intro: [
      "Reconocemos que la industria de la moda y el textil no es sostenible por naturaleza. De hecho, la idea de una «marca de moda sostenible» puede parecer contradictoria.",
      "Lo ideal, en términos de sostenibilidad, sería dejar de producir ropa nueva por completo. Sin embargo, sabemos que no es realista. La moda tiene un papel importante en nuestro día a día, y la industria textil es una de las mayores del mundo y da sustento a millones de personas.",
      "En Retrorift nos comprometemos a mejorar de forma continua adoptando prácticas más sostenibles que reduzcan el impacto ambiental de nuestra producción y de nuestras operaciones diarias.",
      "Siempre estamos buscando mejores tejidos y métodos de producción más responsables. Nuestro camino implica aprender constantemente, crecer y comprometernos a hacerlo mejor. Por encima de todo, creemos en ser transparentes y honestos con nuestros clientes. Nunca haremos afirmaciones engañosas sobre sostenibilidad ni usaremos la responsabilidad ambiental como reclamo publicitario.",
    ],
    wheelAlt:
      "Los pilares de un buen producto de moda: Estilo (¿encaja con la estética de la marca y las tendencias actuales?), Rendimiento (¿ofrece calidad, durabilidad, comodidad y valor?) e Impacto (¿su material y su proceso de producción reducen el impacto ambiental y apoyan una moda responsable?)",
    performanceTitle: "Rendimiento del producto",
    performance: [
      "Cada producto de nuestra marca debe cumplir las expectativas de los clientes y nuestras Normas de Rendimiento para Materias Primas y Productos Terminados. Estas normas ayudan a garantizar que los productos sigan siendo duraderos en distintas condiciones ambientales y que los materiales no provoquen reacciones no deseadas durante la fabricación.",
      "Para mantener nuestro alto nivel de confección, usamos un marco interno llamado «Estilo, Rendimiento e Impacto». Este marco guía el desarrollo de cada producto de nuestras marcas y orienta las decisiones sobre materiales respetuosos con el medio ambiente y la inversión en innovación de materiales.",
    ],
    photoAlt: "Un modelo quieto mientras dos personas pasan desenfocadas por el movimiento",
    careTitle: "Crear productos con cuidado",
    careText:
      "Nos comprometemos a explorar materiales innovadores y a adoptar métodos de producción más responsables. Nuestro enfoque se centra en reducir los residuos y la contaminación, alargar la vida de nuestros productos y apoyar prácticas que ayuden a proteger y restaurar el medio natural.",
    communityTitle: "Apoyar a nuestras comunidades",
    communityText:
      "Nos comprometemos a fortalecer las comunidades donde viven y trabajan nuestros empleados. También nos esforzamos por dar a nuestros socios de la cadena de suministro los recursos, los conocimientos y el apoyo que necesitan para crecer y prosperar en las regiones donde operamos.",
    ceoAlt: "Blessing Friday, directora ejecutiva de Retrorift, sonriendo con un traje burdeos",
    quote:
      "Con un diseño cuidado, materiales innovadores y un abastecimiento más responsable, unimos el estilo atemporal y la creatividad moderna para crear una moda que evoluciona con las tendencias sin dejar de ser fiel a la identidad de nuestra marca.",
    ceoRole: "Directora ejecutiva",
  },
};
