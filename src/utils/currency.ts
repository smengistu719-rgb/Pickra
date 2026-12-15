export type SupportedCurrencyCode = 'USD' | 'EUR' | 'GBP' | 'ETB' | 'CAD' | 'AUD';

export const CURRENCY_STORAGE_KEY = 'pickra_currency_v1';

export interface CurrencyOption {
  code: SupportedCurrencyCode;
  symbol: string;
  label: string;
  shortLabel: string;
  rateFromUsd: number;
  decimals: number;
}

export const SUPPORTED_CURRENCIES: CurrencyOption[] = [
  {
    code: 'USD',
    symbol: '$',
    label: 'USD ($) · US Dollar',
    shortLabel: 'USD ($)',
    rateFromUsd: 1,
    decimals: 2,
  },
  {
    code: 'EUR',
    symbol: '€',
    label: 'EUR (€) · Euro',
    shortLabel: 'EUR (€)',
    rateFromUsd: 0.92,
    decimals: 2,
  },
  {
    code: 'GBP',
    symbol: '£',
    label: 'GBP (£) · British Pound',
    shortLabel: 'GBP (£)',
    rateFromUsd: 0.79,
    decimals: 2,
  },
  {
    code: 'ETB',
    symbol: 'ETB ',
    label: 'ETB (Br) · Ethiopian Birr',
    shortLabel: 'ETB (Br)',
    rateFromUsd: 125,
    decimals: 0,
  },
  {
    code: 'CAD',
    symbol: 'CA$',
    label: 'CAD (CA$) · Canadian Dollar',
    shortLabel: 'CAD (CA$)',
    rateFromUsd: 1.39,
    decimals: 2,
  },
  {
    code: 'AUD',
    symbol: 'A$',
    label: 'AUD (A$) · Australian Dollar',
    shortLabel: 'AUD (A$)',
    rateFromUsd: 1.54,
    decimals: 2,
  },
];

export function isSupportedCurrencyCode(val: unknown): val is SupportedCurrencyCode {
  return (
    val === 'USD' ||
    val === 'EUR' ||
    val === 'GBP' ||
    val === 'ETB' ||
    val === 'CAD' ||
    val === 'AUD'
  );
}

export function getCurrencyOption(code: SupportedCurrencyCode): CurrencyOption {
  return (
    SUPPORTED_CURRENCIES.find((c) => c.code === code) || SUPPORTED_CURRENCIES[0]
  );
}

export function formatCurrencyFromUsdCents(
  usdCents: number,
  currency: SupportedCurrencyCode = 'USD'
): string {
  const safeCents = Number.isFinite(usdCents) ? Math.max(0, usdCents) : 0;
  const opt = getCurrencyOption(currency);
  const converted = (safeCents / 100) * opt.rateFromUsd;

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: opt.code,
      minimumFractionDigits: opt.decimals,
      maximumFractionDigits: opt.decimals,
    }).format(converted);
  } catch {
    return `${opt.symbol}${converted.toFixed(opt.decimals)}`;
  }
}

export type PriceRangeFilterKey =
  | 'all'
  | 'under_25'
  | '25_50'
  | '50_100'
  | '100_250'
  | 'over_250';

export const PRICE_RANGE_OPTIONS: {
  key: PriceRangeFilterKey;
  label: string;
}[] = [
  { key: 'all', label: 'All Prices' },
  { key: 'under_25', label: 'Under $25' },
  { key: '25_50', label: '$25 – $50' },
  { key: '50_100', label: '$50 – $100' },
  { key: '100_250', label: '$100 – $250' },
  { key: 'over_250', label: '$250+' },
];

export function matchesUsdPriceRange(
  usdCents: number,
  rangeKey: PriceRangeFilterKey
): boolean {
  if (rangeKey === 'all') return true;
  if (rangeKey === 'under_25') return usdCents < 2500;
  if (rangeKey === '25_50') return usdCents >= 2500 && usdCents < 5000;
  if (rangeKey === '50_100') return usdCents >= 5000 && usdCents < 10000;
  if (rangeKey === '100_250') return usdCents >= 10000 && usdCents < 25000;
  if (rangeKey === 'over_250') return usdCents >= 25000;
  return true;
}

export function matchesUsdPriceRangeBounds(
  minUsdCents: number,
  maxUsdCents: number,
  rangeKey: PriceRangeFilterKey
): boolean {
  if (rangeKey === 'all') return true;
  const low = Math.min(minUsdCents, maxUsdCents);
  const high = Math.max(minUsdCents, maxUsdCents);
  if (rangeKey === 'under_25') return low < 2500;
  if (rangeKey === '25_50') return high >= 2500 && low < 5000;
  if (rangeKey === '50_100') return high >= 5000 && low < 10000;
  if (rangeKey === '100_250') return high >= 10000 && low < 25000;
  if (rangeKey === 'over_250') return high >= 25000;
  return true;
}

export function extractUsdCentsFromLabel(priceLabel: string): number | null {
  if (!priceLabel || typeof priceLabel !== 'string') return null;
  const match = priceLabel.match(/\$\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/);
  if (!match) return null;
  const numeric = Number(match[1].replace(/,/g, ''));
  if (!Number.isFinite(numeric) || numeric < 0) return null;
  return Math.round(numeric * 100);
}

export function formatAffiliatePriceLabel(
  priceLabel: string,
  currency: SupportedCurrencyCode = 'USD'
): string {
  if (!priceLabel || currency === 'USD') return priceLabel;
  return priceLabel.replace(
    /\$\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/g,
    (_full, rawNum) => {
      const val = Number(String(rawNum).replace(/,/g, ''));
      if (!Number.isFinite(val) || val < 0) return _full;
      return formatCurrencyFromUsdCents(Math.round(val * 100), currency);
    }
  );
}
