import type { PolicySection } from "@/components/pages/policy-page";
import { POLICY, STORE } from "@/data/site";

// Copy for the pages that have no Figma design. Legal pages are drafts: a lawyer must review
// them before launch. Numbers come from POLICY in site.ts so they change in one place.

export type PolicyDoc = {
  title: string;
  intro: string;
  draft?: boolean;
  sections: PolicySection[];
};

export const WARRANTY: PolicyDoc = {
  title: "Warranty",
  intro: "We stand behind how our pieces are made.",
  sections: [
    {
      heading: "What's covered",
      body: [
        `Every Retrorift piece is covered against manufacturing faults for ${POLICY.warrantyDays} days from delivery. That includes:`,
        {
          list: [
            "Seams coming apart under normal wear",
            "Broken zips, drawcords or eyelets",
            "Prints cracking or peeling when washed as the care label says",
          ],
        },
      ],
    },
    {
      heading: "What isn't covered",
      body: [
        {
          list: [
            "Normal wear and tear, such as pilling or gradual fading",
            "Damage from washing, drying or ironing against the care label",
            "Accidents, alterations or misuse",
          ],
        },
      ],
    },
    {
      heading: "How to make a claim",
      body: [
        `Email ${STORE.email} with your order number, a short description and clear photos of the fault. We'll reply with next steps and, if the claim is approved, repair, replace or refund the item.`,
      ],
    },
  ],
};

export const COOKIES: PolicyDoc = {
  title: "Cookie Policy",
  intro: "What cookies we use and how you can control them.",
  draft: true,
  sections: [
    {
      heading: "What cookies are",
      body: [
        "Cookies are small files a website stores on your device. They help the site work and remember your choices.",
      ],
    },
    {
      heading: "Cookies we use",
      body: [
        {
          list: [
            "Essential: keep your bag and checkout working. These can't be switched off.",
            "Preferences: remember choices such as your region.",
            "Analytics: tell us which pages people use so we can improve the site. We only set these with your consent.",
          ],
        },
        "This site currently stores your bag in your browser's local storage so it's still there when you come back.",
      ],
    },
    {
      heading: "Managing cookies",
      body: [
        "You can block or delete cookies in your browser settings. If you block essential cookies, parts of the site such as the bag may stop working.",
      ],
    },
    {
      heading: "Contact",
      body: [`Questions about cookies? Email ${STORE.email}.`],
    },
  ],
};
