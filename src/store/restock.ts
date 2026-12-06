import { create } from "zustand";
import { persist } from "zustand/middleware";

// "Email me when it's back" requests. CONFIRM: kept in the browser until there is a backend or
// email tool (e.g. Klaviyo, Mailchimp) to send the back-in-stock message.

type RestockRequest = { slug: string; email: string; at: string };

type RestockState = {
  requests: RestockRequest[];
  request: (slug: string, email: string) => void;
};

export const useRestock = create<RestockState>()(
  persist(
    (set) => ({
      requests: [],
      request: (slug, email) =>
        set(({ requests }) => ({
          requests: [
            ...requests.filter((r) => !(r.slug === slug && r.email === email)),
            { slug, email, at: new Date().toISOString() },
          ],
        })),
    }),
    { name: "retrorift-restock" },
  ),
);
