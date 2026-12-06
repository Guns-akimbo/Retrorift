import type { PolicySection } from "@/components/pages/policy-page";
import { POLICY, STORE } from "@/data/site";

// Copy for the pages that have no Figma design. Legal pages are drafts: a lawyer must review
// them before launch. Numbers come from POLICY in site.ts so they change in one place.

type Page = { title: string; intro: string; draft?: boolean; sections: PolicySection[] };

export const SHIPPING: Page = {
  title: "Shipping Details",
  intro: "Where we deliver, how long it takes and how to follow your order.",
  sections: [
    {
      heading: "Where we deliver",
      body: [
        "We deliver to every state in Nigeria. You can also collect your order from our Lagos store.",
      ],
    },
    {
      heading: "Delivery times",
      body: [
        {
          list: [
            `Lagos: ${POLICY.lagosDelivery}`,
            `Rest of Nigeria: ${POLICY.nationwideDelivery}`,
            "Store pickup: we email you when your order is ready to collect",
          ],
        },
        "Times start once your order is confirmed and exclude public holidays.",
      ],
    },
    {
      heading: "Delivery costs",
      body: [
        "Delivery is calculated at checkout from your address and the size of your order, so you always see the full price before you pay.",
      ],
    },
    {
      heading: "Tracking your order",
      body: [
        "When your order ships we email you a tracking link. You can also use Track order at the top of any page with your order number and email address.",
      ],
    },
    {
      heading: "If something goes wrong",
      body: [
        `If your parcel is late, damaged or missing an item, contact us within ${POLICY.reportIssueHours} hours of the expected delivery date and we'll put it right.`,
      ],
    },
  ],
};

export const RETURNS: Page = {
  title: "Returns & Exchanges",
  intro: `Changed your mind? You have ${POLICY.returnWindowDays} days to send it back.`,
  sections: [
    {
      heading: "What you can return",
      body: [
        `You can return or exchange items within ${POLICY.returnWindowDays} days of delivery, as long as they are:`,
        {
          list: [
            "Unworn, unwashed and in their original condition",
            "Returned with all tags attached",
            "In their original packaging where possible",
          ],
        },
      ],
    },
    {
      heading: "How to start a return",
      body: [
        {
          list: [
            "Select Start a return above and enter your order number and email address.",
            "We'll email you a return form and instructions.",
            "Pack the items securely and drop them at the store or send them with the courier we arrange.",
          ],
        },
      ],
    },
    {
      heading: "Exchanges",
      body: [
        "Need another size or colour? Choose Exchange on the return form. We'll send the new item as soon as your return reaches us, subject to stock.",
      ],
    },
    {
      heading: "Refunds",
      body: [
        "Once we receive and check your return we refund the original payment method. Your bank may take a few working days to show it in your account. Original delivery charges are not refunded unless the item was faulty or we sent the wrong one.",
      ],
    },
    {
      heading: "Faulty or wrong items",
      body: [
        `If an item arrives damaged or isn't what you ordered, contact us within ${POLICY.reportIssueHours} hours of delivery with your order number and a photo. We'll cover the return and send a replacement or refund in full.`,
      ],
    },
  ],
};

export const WARRANTY: Page = {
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

export const SUSTAINABILITY: Page = {
  title: "Sustainability",
  intro: "Fewer, better pieces, made to be worn for years.",
  sections: [
    {
      heading: "Our approach",
      body: [
        "The most sustainable garment is the one you keep wearing. We design pieces to outlast trends: heavyweight fabrics, reinforced seams and cuts that work season after season.",
      ],
    },
    {
      heading: "Making less, better",
      body: [
        "We release small, considered drops instead of constant new stock, which keeps waste down and every piece worth owning.",
      ],
    },
    {
      heading: "Packaging",
      body: [
        "We're moving our packaging to recyclable and reusable materials and cutting single-use plastic wherever we can.",
      ],
    },
    {
      heading: "Your part",
      body: [
        "Washing cooler, drying on a line and storing clothes well all help them last longer. Our Product Care guide shows how.",
      ],
    },
    {
      heading: "We're still learning",
      body: [
        "We'll share specific goals and progress here as we set them. If you have ideas or questions, we'd love to hear from you.",
      ],
    },
  ],
};

export const TERMS: Page = {
  title: "Terms & Conditions",
  intro: "The rules for using this website and buying from Retrorift.",
  draft: true,
  sections: [
    {
      heading: "About these terms",
      body: [
        "These terms apply when you use this website or buy from Retrorift. By placing an order you agree to them. Please read them alongside our Privacy Policy and Cookie Policy.",
      ],
    },
    {
      heading: "Orders and payment",
      body: [
        "Your order is an offer to buy. We accept it when we email your order confirmation. Prices are shown in Naira and include VAT where it applies. We may cancel an order and refund you in full if an item is out of stock or was priced wrongly.",
      ],
    },
    {
      heading: "Delivery",
      body: ["Delivery times and costs are set out on our Shipping Details page."],
    },
    {
      heading: "Returns and refunds",
      body: [
        "You can return eligible items as described on our Returns & Exchanges page. This does not affect your rights under Nigerian consumer protection law.",
      ],
    },
    {
      heading: "Our content",
      body: [
        "All text, images, logos and designs on this site belong to Retrorift or are used with permission. You may not copy or reuse them without our written consent.",
      ],
    },
    {
      heading: "Liability",
      body: [
        "We are responsible for loss or damage you suffer that is a foreseeable result of us breaking these terms. We are not responsible for losses that are not foreseeable or that are caused by events outside our control.",
      ],
    },
    {
      heading: "Governing law",
      body: [
        "These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Lagos State will deal with any dispute.",
      ],
    },
    {
      heading: "Changes and contact",
      body: [
        `We may update these terms from time to time; the date at the top shows the latest version. Questions? Email ${STORE.email}.`,
      ],
    },
  ],
};

export const COOKIES: Page = {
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

export const PRIVACY: Page = {
  title: "Privacy Policy",
  intro: "How we collect, use and protect your personal data.",
  draft: true,
  sections: [
    {
      heading: "Who we are",
      body: [
        `Retrorift is responsible for the personal data you share with us. You can reach us at ${STORE.email} or at our store: ${STORE.addressLines.join(" ")}`,
      ],
    },
    {
      heading: "What we collect",
      body: [
        {
          list: [
            "Details you give us: name, email, phone number and delivery address",
            "Order details: what you bought, when, and how you paid (we never see or store full card numbers)",
            "Messages you send through our contact and return forms",
            "Basic technical data such as browser type and pages visited",
          ],
        },
      ],
    },
    {
      heading: "How we use it",
      body: [
        {
          list: [
            "To process, deliver and support your orders",
            "To answer your questions and handle returns",
            "To send newsletters, only if you've signed up, and you can unsubscribe at any time",
            "To keep the site secure and improve it",
          ],
        },
      ],
    },
    {
      heading: "Who we share it with",
      body: [
        "We share only what's needed with the companies that help us run the shop, such as payment processors and delivery partners. We never sell your data.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        "We keep order records for as long as the law requires for tax and accounting, and other data only for as long as we need it for the purposes above.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "Under the Nigeria Data Protection Act 2023 you can ask to see, correct or delete your personal data, object to how we use it, or withdraw consent. Email us to make a request. You can also complain to the Nigeria Data Protection Commission.",
      ],
    },
    {
      heading: "Changes",
      body: ["We'll post any changes to this policy here and update the date at the top."],
    },
  ],
};
