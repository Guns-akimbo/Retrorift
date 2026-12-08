// Where the visitor is browsing from, for first-visit defaults (display currency, checkout
// country). Two sources:
// 1. The country the host detects from the visitor's connection (Vercel and Cloudflare send it as a
//    request header). The proxy copies it into the "rr-country" cookie.
// 2. The browser's time zone, when there's no cookie (local development, other hosts).
// Shoppers can always change both; their choice wins.

export const COUNTRY_COOKIE = "rr-country";

/** Two-letter country code from the cookie, if the host provided one. */
export function detectedCountry(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)rr-country=([A-Z]{2})/);
  return match ? match[1] : null;
}

// Time zones of the countries checkout lists by name
const ZONE_COUNTRY: Record<string, string> = {
  "Africa/Lagos": "NG",
  "Africa/Accra": "GH",
  "Africa/Nairobi": "KE",
  "Africa/Johannesburg": "ZA",
  "Europe/London": "GB",
  "Europe/Belfast": "GB",
  "America/Toronto": "CA",
  "America/Vancouver": "CA",
  "America/Edmonton": "CA",
  "America/Winnipeg": "CA",
  "America/Halifax": "CA",
  "America/New_York": "US",
  "America/Chicago": "US",
  "America/Denver": "US",
  "America/Phoenix": "US",
  "America/Los_Angeles": "US",
  "America/Anchorage": "US",
  "Pacific/Honolulu": "US",
};

/** Best guess at the visitor's country: the host's answer first, then the time zone. */
export function guessCountry(): string | null {
  const fromHost = detectedCountry();
  if (fromHost) return fromHost;
  try {
    return ZONE_COUNTRY[Intl.DateTimeFormat().resolvedOptions().timeZone ?? ""] ?? null;
  } catch {
    return null;
  }
}
