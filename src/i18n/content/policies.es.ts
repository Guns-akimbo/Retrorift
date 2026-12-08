import type { PolicyDoc } from "@/data/policies";
import { POLICY, STORE } from "@/data/site";

// Spanish versions of the pages in src/data/policies.ts. Same structure, numbers from site.ts.

export const WARRANTY_ES: PolicyDoc = {
  title: "Garantía",
  intro: "Respondemos por la forma en que se fabrican nuestras prendas.",
  sections: [
    {
      heading: "Qué cubre",
      body: [
        `Cada prenda Retrorift está cubierta contra defectos de fabricación durante ${POLICY.warrantyDays} días desde la entrega. Esto incluye:`,
        {
          list: [
            "Costuras que se abren con un uso normal",
            "Cremalleras, cordones o ojales rotos",
            "Estampados que se agrietan o se despegan al lavarlos según la etiqueta de cuidado",
          ],
        },
      ],
    },
    {
      heading: "Qué no cubre",
      body: [
        {
          list: [
            "El desgaste normal, como las bolitas o la pérdida gradual de color",
            "Daños por lavar, secar o planchar sin seguir la etiqueta de cuidado",
            "Accidentes, arreglos o mal uso",
          ],
        },
      ],
    },
    {
      heading: "Cómo presentar una reclamación",
      body: [
        `Escribe a ${STORE.email} con tu número de pedido, una breve descripción y fotos claras del defecto. Te responderemos con los siguientes pasos y, si la reclamación se aprueba, repararemos, sustituiremos o reembolsaremos el artículo.`,
      ],
    },
  ],
};

export const COOKIES_ES: PolicyDoc = {
  title: "Política de cookies",
  intro: "Qué cookies usamos y cómo puedes controlarlas.",
  draft: true,
  sections: [
    {
      heading: "Qué son las cookies",
      body: [
        "Las cookies son pequeños archivos que un sitio web guarda en tu dispositivo. Ayudan a que el sitio funcione y recuerdan tus preferencias.",
      ],
    },
    {
      heading: "Cookies que usamos",
      body: [
        {
          list: [
            "Esenciales: mantienen en funcionamiento tu bolsa y el pago. No se pueden desactivar.",
            "Preferencias: recuerdan opciones como tu región.",
            "Analíticas: nos indican qué páginas se visitan para que podamos mejorar el sitio. Solo las usamos con tu consentimiento.",
          ],
        },
        "Actualmente, este sitio guarda tu bolsa en el almacenamiento local de tu navegador para que siga ahí cuando vuelvas.",
      ],
    },
    {
      heading: "Gestionar las cookies",
      body: [
        "Puedes bloquear o eliminar las cookies desde la configuración de tu navegador. Si bloqueas las cookies esenciales, algunas partes del sitio, como la bolsa, podrían dejar de funcionar.",
      ],
    },
    {
      heading: "Contacto",
      body: [`¿Tienes preguntas sobre las cookies? Escribe a ${STORE.email}.`],
    },
  ],
};
