import React, { useState } from 'react';
import { Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import {
  CookieConsentPreferences,
  saveCookieConsentPreferences,
} from '../utils/adsense';

interface CookieConsentBannerProps {
  visible: boolean;
  initialPrefs: CookieConsentPreferences | null;
  onSaved: (prefs: CookieConsentPreferences) => void;
  onDismiss: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  visible,
  initialPrefs,
  onSaved,
  onDismiss,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const [showCustomize, setShowCustomize] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(
    initialPrefs ? initialPrefs.analytics : true
  );
  const [advertisingEnabled, setAdvertisingEnabled] = useState(
    initialPrefs ? initialPrefs.advertising : true
  );

  if (!visible) return null;

  function commitChoice(analytics: boolean, advertising: boolean) {
    const nextPrefs: CookieConsentPreferences = {
      essential: true,
      analytics,
      advertising,
      updatedAtIso: new Date().toISOString(),
    };
    saveCookieConsentPreferences(nextPrefs);
    setShowCustomize(false);
    onSaved(nextPrefs);
  }

  return (
    <aside
      aria-label="Cookie and Advertising Preferences"
      className="fixed bottom-4 left-4 right-4 z-50 max-w-3xl mx-auto bg-white border border-stone-300 shadow-2xl rounded-2xl p-5 sm:p-6 text-stone-800"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#F5F2EB] border border-stone-200 flex items-center justify-center shrink-0 text-[#9A3412]">
            <Cookie className="w-4 h-4" />
          </div>
          <div className="space-y-1.5">
            <div className="text-xs font-semibold uppercase tracking-wide text-[#9A3412]">
              Cookie &amp; Advertising Transparency
            </div>
            <h2 className="font-serif text-base sm:text-lg font-medium text-stone-900 leading-snug">
              Your privacy choices on Pickras
            </h2>
            <p className="text-xs text-stone-600 leading-relaxed">
              Pickras uses essential storage for shopping bag checkout, currency preference, and security, plus optional cookies for readership analytics and Google AdSense advertising. Third-party vendors, including Google, may use cookies to serve ads based on your visits.{' '}
              <button
                type="button"
                onClick={() => {
                  onDismiss();
                  onOpenPrivacy();
                }}
                className="font-semibold text-[#9A3412] hover:underline cursor-pointer"
              >
                Privacy &amp; Cookie Policy
              </button>
              {' · '}
              <button
                type="button"
                onClick={() => {
                  onDismiss();
                  onOpenTerms();
                }}
                className="font-semibold text-stone-700 hover:underline cursor-pointer"
              >
                Terms &amp; Disclosures
              </button>
            </p>
          </div>
        </div>

        {initialPrefs && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Close cookie preferences"
            className="p-1.5 text-stone-400 hover:text-stone-900 rounded-lg hover:bg-stone-100 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {showCustomize && (
        <div className="mt-4 pt-4 border-t border-stone-200 space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-4 p-3 rounded-xl bg-[#FBF9F5] border border-stone-200">
            <div>
              <div className="font-semibold text-stone-900">
                Strictly Necessary Storage
              </div>
              <div className="text-[11px] text-stone-500">
                Required for shopping bag, currency display, authentication, and security. Always active.
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md shrink-0">
              <ShieldCheck className="w-3 h-3" />
              Always On
            </span>
          </div>

          <label className="flex items-center justify-between gap-4 p-3 rounded-xl bg-[#FBF9F5] border border-stone-200 cursor-pointer">
            <div>
              <div className="font-semibold text-stone-900">
                Performance &amp; Editorial Analytics
              </div>
              <div className="text-[11px] text-stone-500">
                Helps measure readership engagement across essays and storefront listings without selling personal data.
              </div>
            </div>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="w-4 h-4 accent-[#9A3412] shrink-0"
            />
          </label>

          <label className="flex items-center justify-between gap-4 p-3 rounded-xl bg-[#FBF9F5] border border-stone-200 cursor-pointer">
            <div>
              <div className="font-semibold text-stone-900">
                Google AdSense &amp; Personalized Advertising
              </div>
              <div className="text-[11px] text-stone-500">
                Allows Google and certified partners to serve relevant ads; when off, only non-personalized contextual ads may appear.
              </div>
            </div>
            <input
              type="checkbox"
              checked={advertisingEnabled}
              onChange={(e) => setAdvertisingEnabled(e.target.checked)}
              className="w-4 h-4 accent-[#9A3412] shrink-0"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={() => setShowCustomize((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-700 hover:text-stone-900 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#9A3412]" />
          <span>{showCustomize ? 'Hide Options' : 'Customize Cookies'}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={() => commitChoice(false, false)}
            className="px-3.5 py-2 text-xs font-medium text-stone-800 bg-[#F3EFE8] hover:bg-stone-200 rounded-lg transition-colors cursor-pointer"
          >
            Essential Only
          </button>
          {showCustomize && (
            <button
              type="button"
              onClick={() => commitChoice(analyticsEnabled, advertisingEnabled)}
              className="px-4 py-2 text-xs font-semibold text-white bg-stone-800 hover:bg-stone-900 rounded-lg transition-colors cursor-pointer"
            >
              Save Preferences
            </button>
          )}
          <button
            type="button"
            onClick={() => commitChoice(true, true)}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#9A3412] hover:bg-[#7C2D12] rounded-lg transition-colors cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>
    </aside>
  );
};
