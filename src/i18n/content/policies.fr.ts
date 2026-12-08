import type { PolicyDoc } from "@/data/policies";
import { POLICY, STORE } from "@/data/site";

// French versions of the pages in src/data/policies.ts. Same structure, numbers from site.ts.

export const WARRANTY_FR: PolicyDoc = {
  title: "Garantie",
  intro: "Nous nous engageons sur la qualité de fabrication de nos pièces.",
  sections: [
    {
      heading: "Ce qui est couvert",
      body: [
        `Chaque pièce Retrorift est garantie contre les défauts de fabrication pendant ${POLICY.warrantyDays} jours à compter de la livraison. Cela comprend :`,
        {
          list: [
            "Les coutures qui se défont lors d'un usage normal",
            "Les fermetures éclair, cordons de serrage ou œillets cassés",
            "Les imprimés qui craquellent ou se décollent alors que le vêtement a été lavé selon l'étiquette d'entretien",
          ],
        },
      ],
    },
    {
      heading: "Ce qui n'est pas couvert",
      body: [
        {
          list: [
            "L'usure normale, comme le boulochage ou la décoloration progressive",
            "Les dommages dus à un lavage, un séchage ou un repassage non conformes à l'étiquette d'entretien",
            "Les accidents, retouches ou mauvais usages",
          ],
        },
      ],
    },
    {
      heading: "Comment faire une réclamation",
      body: [
        `Écrivez à ${STORE.email} en indiquant votre numéro de commande, une courte description et des photos nettes du défaut. Nous vous répondrons avec la marche à suivre et, si la réclamation est acceptée, nous réparerons, remplacerons ou rembourserons l'article.`,
      ],
    },
  ],
};

export const COOKIES_FR: PolicyDoc = {
  title: "Politique de cookies",
  intro: "Les cookies que nous utilisons et comment les gérer.",
  draft: true,
  sections: [
    {
      heading: "Qu'est-ce qu'un cookie ?",
      body: [
        "Les cookies sont de petits fichiers qu'un site web enregistre sur votre appareil. Ils permettent au site de fonctionner et de mémoriser vos choix.",
      ],
    },
    {
      heading: "Les cookies que nous utilisons",
      body: [
        {
          list: [
            "Essentiels : ils font fonctionner votre panier et le paiement. Ils ne peuvent pas être désactivés.",
            "Préférences : ils mémorisent vos choix, comme votre région.",
            "Mesure d'audience : ils nous indiquent quelles pages sont consultées afin d'améliorer le site. Nous ne les déposons qu'avec votre consentement.",
          ],
        },
        "Ce site enregistre actuellement votre panier dans le stockage local de votre navigateur, pour qu'il soit toujours là à votre retour.",
      ],
    },
    {
      heading: "Gérer les cookies",
      body: [
        "Vous pouvez bloquer ou supprimer les cookies dans les réglages de votre navigateur. Si vous bloquez les cookies essentiels, certaines parties du site, comme le panier, risquent de ne plus fonctionner.",
      ],
    },
    {
      heading: "Contact",
      body: [`Une question sur les cookies ? Écrivez à ${STORE.email}.`],
    },
  ],
};
