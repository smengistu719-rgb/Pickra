export interface CookieConsentPreferences {
  essential: true;
  analytics: boolean;
  advertising: boolean;
  updatedAtIso: string;
}

export const COOKIE_CONSENT_STORAGE_KEY = 'pickras_cookie_consent_v1';

export function isValidAdSensePublisherId(raw?: string): boolean {
  if (!raw || typeof raw !== 'string') return false;
  return /^ca-pub-[0-9]{10,20}$/.test(raw.trim());
}

export function normalizeAdSensePublisherId(raw?: string): string {
  if (!raw || typeof raw !== 'string') return '';
  const cleaned = raw.trim().toLowerCase();
  if (/^pub-[0-9]{10,20}$/.test(cleaned)) {
    return `ca-${cleaned}`;
  }
  return /^ca-pub-[0-9]{10,20}$/.test(cleaned) ? cleaned : '';
}

export function normalizeAdSenseSlotId(raw?: string): string {
  if (!raw || typeof raw !== 'string') return '';
  const digits = raw.replace(/[^0-9]/g, '').slice(0, 20);
  return /^[0-9]{6,20}$/.test(digits) ? digits : '';
}

export function buildAdsTxtContent(publisherId?: string): string {
  const validCaPub = normalizeAdSensePublisherId(publisherId);
  if (!validCaPub) {
    return [
      '# Pickras Authorized Digital Sellers (ads.txt)',
      '# Enter your ca-pub-XXXXXXXXXXXXXXXX Publisher ID in Admin -> Site Settings first.',
      '# Format: google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0',
    ].join('\n');
  }
  const pubOnly = validCaPub.replace(/^ca-/, '');
  return `google.com, ${pubOnly}, DIRECT, f08c47fec0942fa0\n`;
}

export function loadSavedCookieConsent(): CookieConsentPreferences | null {
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentPreferences>;
    if (typeof parsed.advertising !== 'boolean') return null;
    return {
      essential: true,
      analytics: Boolean(parsed.analytics),
      advertising: Boolean(parsed.advertising),
      updatedAtIso:
        typeof parsed.updatedAtIso === 'string'
          ? parsed.updatedAtIso
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveCookieConsentPreferences(
  prefs: CookieConsentPreferences
): void {
  try {
    localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage quota errors
  }

  try {
    const win = window as unknown as {
      adsbygoogle?: { requestNonPersonalizedAds?: number };
      gtag?: (...args: unknown[]) => void;
    };
    if (typeof win.gtag === 'function') {
      win.gtag('consent', 'update', {
        ad_storage: prefs.advertising ? 'granted' : 'denied',
        ad_user_data: prefs.advertising ? 'granted' : 'denied',
        ad_personalization: prefs.advertising ? 'granted' : 'denied',
        analytics_storage: prefs.analytics ? 'granted' : 'denied',
      });
    }
    if (win.adsbygoogle) {
      win.adsbygoogle.requestNonPersonalizedAds = prefs.advertising ? 0 : 1;
    }
  } catch {
    // ignore third-party consent bridge errors
  }
}
