import { create } from "zustand";
import { persist } from "zustand/middleware";
import { WELCOME_OFFER } from "@/data/promo";

// Newsletter and welcome-offer sign-ups. CONFIRM: kept in this browser until an email tool
// (Klaviyo, Mailchimp, Brevo…) or the backend receives them; `leads` is the list to send.

export type LeadSource = "welcome-popup" | "newsletter";
export type Lead = { email: string; source: LeadSource; at: string; page: string };

type LeadsState = {
  leads: Lead[];
  /** The shopper's own sign-up, so we stop asking and can fill in their code */
  email: string | null;
  code: string | null;
  popupDismissedAt: string | null;
  subscribe: (email: string, source: LeadSource) => string;
  dismissPopup: () => void;
};

export const useLeads = create<LeadsState>()(
  persist(
    (set) => ({
      leads: [],
      email: null,
      code: null,
      popupDismissedAt: null,
      subscribe: (email, source) => {
        const clean = email.trim().toLowerCase();
        set(({ leads }) => ({
          email: clean,
          code: WELCOME_OFFER.code,
          leads: [
            ...leads.filter((l) => !(l.email === clean && l.source === source)),
            { email: clean, source, at: new Date().toISOString(), page: window.location.pathname },
          ],
        }));
        return WELCOME_OFFER.code;
      },
      dismissPopup: () => set({ popupDismissedAt: new Date().toISOString() }),
    }),
    { name: "retrorift-leads" },
  ),
);
