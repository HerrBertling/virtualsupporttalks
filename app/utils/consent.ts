/**
 * Cookie consent, read and written in the browser only.
 *
 * Pages are cached by the Netlify CDN for everyone, so the server must not
 * look at the consent cookie while rendering. Otherwise the cached copy of
 * a page shows the wrong state to the next visitor (banner that never goes
 * away, or tracking without consent).
 *
 * The cookie keeps the format the server used to write (base64 JSON), so
 * visitors who already accepted stay accepted.
 */
export const CONSENT_COOKIE = "vst-gdpr-consent";
const ONE_YEAR = 31536000;

export type Consent = "accepted" | "declined" | "unset";

export function parseConsent(cookieHeader: string): Consent {
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${CONSENT_COOKIE}=([^;]*)`));
  if (!match) return "unset";
  try {
    const value = JSON.parse(atob(decodeURIComponent(match[1])));
    if (value?.gdprConsent === true) return "accepted";
    if (value?.gdprConsent === false) return "declined";
  } catch {
    // Broken cookie: treat as undecided and ask again.
  }
  return "unset";
}

export function serializeConsent(accepted: boolean, secure = true): string {
  const value = encodeURIComponent(btoa(JSON.stringify({ gdprConsent: accepted })));
  return `${CONSENT_COOKIE}=${value}; Max-Age=${ONE_YEAR}; Path=/; SameSite=Lax${secure ? "; Secure" : ""}`;
}

export function readConsent(): Consent {
  return parseConsent(document.cookie);
}

export function storeConsent(accepted: boolean): void {
  document.cookie = serializeConsent(accepted, window.location.protocol === "https:");
}
