// Welcome offer for new subscribers. CONFIRM: the code, the rate and whether it is one per customer.
export const WELCOME_OFFER = {
  code: "WELCOME10",
  rate: 0.1,
  label: "10% off",
};

export type PromoCheck = { ok: true; amount: number } | { ok: false; reason: string };

/** Checks a code against the retail subtotal. `hasOrdered` = this shopper already placed an order. */
export function checkPromo(code: string, subtotal: number, hasOrdered: boolean): PromoCheck {
  if (code.trim().toUpperCase() !== WELCOME_OFFER.code)
    return { ok: false, reason: "That code isn't valid." };
  if (hasOrdered) return { ok: false, reason: "This code is for your first order only." };
  return { ok: true, amount: Math.round(subtotal * WELCOME_OFFER.rate) };
}
