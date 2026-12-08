export const LOCALES = ["en", "fr", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const LOCALE_LABELS: Record<Locale, { short: string; name: string; htmlLang: string }> = {
  en: { short: "EN", name: "English", htmlLang: "en-NG" },
  fr: { short: "FR", name: "Français", htmlLang: "fr" },
  es: { short: "ES", name: "Español", htmlLang: "es" },
};
