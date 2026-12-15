export type OfferKind = 'physical' | 'digital' | 'service';

export type DirectProductKind = 'physical' | 'digital';

export type SellerAccountStatus = 'inactive' | 'pending' | 'active' | 'suspended';

export type ProductApprovalStatus = 'pending' | 'approved' | 'rejected';

export type CustomerPaymentMethod =
  | 'Card'
  | 'Telebirr'
  | 'CBEBirr'
  | 'PayPal'
  | 'BankTransfer';

export type AffiliatePlatform =
  | 'Amazon'
  | 'Digistore24'
  | 'Upwork'
  | 'Fiverr'
  | 'Gumroad'
  | 'ClickBank'
  | 'CJ Affiliate'
  | 'ShareASale'
  | 'Impact'
  | 'eBay'
  | 'Etsy'
  | 'AliExpress'
  | 'Toptal'
  | '99designs'
  | 'Contra'
  | 'PeoplePerHour'
  | 'Custom'
  | (string & {});

export const PRODUCT_AFFILIATE_PLATFORMS: AffiliatePlatform[] = [
  'Amazon',
  'Digistore24',
  'ClickBank',
  'Gumroad',
  'CJ Affiliate',
  'ShareASale',
  'Impact',
  'eBay',
  'Etsy',
  'AliExpress',
  'Custom',
];

export const SERVICE_AFFILIATE_PLATFORMS: AffiliatePlatform[] = [
  'Fiverr',
  'Upwork',
  'Toptal',
  '99designs',
  'Contra',
  'PeoplePerHour',
  'Custom',
];

export const ALL_AFFILIATE_PLATFORMS: AffiliatePlatform[] = [
  'Amazon',
  'Digistore24',
  'Fiverr',
  'Upwork',
  'ClickBank',
  'Gumroad',
  'CJ Affiliate',
  'ShareASale',
  'Impact',
  'eBay',
  'Etsy',
  'AliExpress',
  'Toptal',
  '99designs',
  'Contra',
  'PeoplePerHour',
  'Custom',
];

export type PublishStatus = 'draft' | 'published' | 'archived';

export type PostCategory =
  | 'Hardware & Gear'
  | 'Digital Systems'
  | 'Freelance Talent'
  | 'Field Guides'
  | (string & {});

export const DEFAULT_POST_CATEGORIES: string[] = [
  'Hardware & Gear',
  'Digital Systems',
  'Freelance Talent',
  'Field Guides',
];

export const DEFAULT_BLOG_SAVED_LINKS: string[] = [
  'Pickras Editorial Guidelines :: https://pickras.studio/editorial-standards',
  'Creative Commons License Reference :: https://creativecommons.org/licenses/by/4.0/',
  'MDN Web Documentation :: https://developer.mozilla.org/',
];

export type BlogColorTheme =
  | 'classic'
  | 'midnight'
  | 'sage'
  | 'terracotta'
  | 'slate';

export type CalloutColorTheme =
  | 'amber'
  | 'sage'
  | 'terracotta'
  | 'slate'
  | 'midnight';

export interface BlogThemeConfig {
  id: BlogColorTheme;
  label: string;
  swatchHex: string;
  canvasClass: string;
  surfaceClass: string;
  textClass: string;
  mutedClass: string;
  borderClass: string;
  isDark: boolean;
}

export const BLOG_THEME_PALETTES: Record<BlogColorTheme, BlogThemeConfig> = {
  classic: {
    id: 'classic',
    label: 'Warm Paper',
    swatchHex: '#FAF8F5',
    canvasClass: 'bg-[#FAF8F5]',
    surfaceClass: 'bg-white',
    textClass: 'text-[#1C1917]',
    mutedClass: 'text-stone-600',
    borderClass: 'border-stone-200/90',
    isDark: false,
  },
  sage: {
    id: 'sage',
    label: 'Botanical Sage',
    swatchHex: '#F1F5F2',
    canvasClass: 'bg-[#F1F5F2]',
    surfaceClass: 'bg-white',
    textClass: 'text-[#16231B]',
    mutedClass: 'text-[#44584C]',
    borderClass: 'border-[#D1DEC8]',
    isDark: false,
  },
  terracotta: {
    id: 'terracotta',
    label: 'Clay & Linen',
    swatchHex: '#FBF4EE',
    canvasClass: 'bg-[#FBF4EE]',
    surfaceClass: 'bg-white',
    textClass: 'text-[#291811]',
    mutedClass: 'text-[#6E4F41]',
    borderClass: 'border-[#EAD6C7]',
    isDark: false,
  },
  slate: {
    id: 'slate',
    label: 'Nordic Slate',
    swatchHex: '#F3F6F9',
    canvasClass: 'bg-[#F3F6F9]',
    surfaceClass: 'bg-white',
    textClass: 'text-[#0F172A]',
    mutedClass: 'text-slate-600',
    borderClass: 'border-slate-200',
    isDark: false,
  },
  midnight: {
    id: 'midnight',
    label: 'Midnight Ink',
    swatchHex: '#15171A',
    canvasClass: 'bg-[#15171A]',
    surfaceClass: 'bg-[#1E2126]',
    textClass: 'text-stone-100',
    mutedClass: 'text-stone-400',
    borderClass: 'border-stone-800',
    isDark: true,
  },
};

export type CampaignChannel =
  | 'Storefront Banner'
  | 'Seasonal Offer'
  | 'Social & Email'
  | 'Flash Bundle'
  | (string & {});

export const DEFAULT_CAMPAIGN_CHANNELS: string[] = [
  'Storefront Banner',
  'Seasonal Offer',
  'Social & Email',
  'Flash Bundle',
];

export const DEFAULT_STORE_CATEGORIES: string[] = [
  'Studio Editions',
  'Desk Hardware',
  'Digital Kits',
  'Creator Tools',
  'Templates & eBooks',
];

export const DEFAULT_AFFILIATE_CATEGORIES: string[] = [
  'Studio Hardware',
  'Audio & Video Gear',
  'Digital Courses & SaaS',
  'Design & Brand Identity',
  'Web & Full-Stack Dev',
  'Video Editing & Motion',
  'SEO & Copywriting',
];

export const DEFAULT_DIGITAL_FORMATS: string[] = [
  'PDF Guide / eBook',
  'ZIP Archive / Bundle',
  'Excel / Spreadsheet (.xlsx)',
  'HTML Template / Web App',
  'Digital Tool / Software',
  'Notion / Figma Kit',
  'External Download Link',
];

export type DropdownListKey =
  | 'storeCategories'
  | 'productPlatforms'
  | 'servicePlatforms'
  | 'blogCategories'
  | 'blogSavedLinks'
  | 'affiliateCategories'
  | 'digitalFormats'
  | 'campaignChannels';

export type SectionHeaderKey =
  | 'blogFeed'
  | 'blogStoreShowcase'
  | 'blogAffiliateShowcase'
  | 'storeMasthead'
  | 'productAffiliateMasthead'
  | 'serviceAffiliateMasthead'
  | 'aboutMasthead'
  | 'contactMasthead'
  | 'privacyMasthead'
  | 'termsMasthead';

export interface SectionHeaderCopy {
  kicker: string;
  title: string;
  subtitle?: string;
}

export const DEFAULT_SECTION_HEADERS: Record<SectionHeaderKey, SectionHeaderCopy> = {
  blogFeed: {
    kicker: 'Editorial Blog',
    title: 'Latest Blog Dispatches',
    subtitle: 'Independent long-form essays, field notes, tutorials, and global dispatches.',
  },
  blogStoreShowcase: {
    kicker: 'Creator Store · Direct Checkout',
    title: 'Creator Store Releases',
    subtitle: 'Physical editions and instant digital downloads sold directly by creators.',
  },
  blogAffiliateShowcase: {
    kicker: 'Affiliate Directory · Partner Links',
    title: 'Product & Service Affiliate Picks',
    subtitle: 'Vetted physical gear, digital software, and specialist services across global partner networks.',
  },
  storeMasthead: {
    kicker: 'Pickras Store · Physical & Digital Releases',
    title: 'Shop Direct from Verified Creators — Guest Checkout Supported',
    subtitle:
      'Browse and purchase physical goods or instant digital downloads (PDFs, ZIPs, Excel tools, eBooks, HTML templates) directly without signing in.',
  },
  productAffiliateMasthead: {
    kicker: 'Product Affiliate · Physical & Digital Offers',
    title: 'Curated Physical & Digital Affiliate Picks',
    subtitle:
      'Vetted hardware, software, courses, and digital tools across Amazon, Digistore24, ClickBank, Gumroad, and partner marketplaces. Every link takes you directly to the official product page.',
  },
  serviceAffiliateMasthead: {
    kicker: 'Service Affiliate · Vetted Freelance & Studio Partners',
    title: 'Commission Vetted Creative & Technical Specialists',
    subtitle:
      'Handpicked designers, engineers, editors, and consultants across Fiverr, Upwork, Toptal, 99designs, and specialist partner platforms.',
  },
  aboutMasthead: {
    kicker: 'About Pickras · Editorial Publication & Creator Commerce',
    title: 'Independent Publishing, Direct Creator Goods & Vetted Partner Directories',
    subtitle:
      'Pickras unites four distinct modules under a single editorial standard: an independent Blog, a verified multi-creator Store, a curated Product Affiliate directory, and a specialist Service Affiliate directory.',
  },
  contactMasthead: {
    kicker: 'Contact Us & Confidential Support',
    title: 'Reach the Pickras Desk or Report a Private Issue',
    subtitle:
      'Questions about a Store order, digital download, creator seller account, affiliate partnership, or a confidential privacy/data matter? Send a direct encrypted inquiry to the Pickras team.',
  },
  privacyMasthead: {
    kicker: 'Privacy, Data Protection & Private Issues',
    title: 'How Pickras Protects Buyer, Seller & Reader Privacy',
    subtitle:
      'Clear, enforceable privacy commitments backed by split-collection Firestore isolation, vaulted digital assets, masked payment references, advertising cookie transparency, and confidential escalation.',
  },
  termsMasthead: {
    kicker: 'Terms of Service, Editorial Standards & Disclosures',
    title: 'Terms of Use, Affiliate Disclosure & Advertising Policy',
    subtitle:
      'Clear rules governing Pickras editorial journalism, direct Store purchases, creator seller responsibilities, affiliate referrals, and Google AdSense advertising standards.',
  },
};

export type OrderFulfillmentStatus =
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'fulfilled'
  | 'cancelled';

export type SellerPayoutMethod =
  | 'None'
  | 'Telebirr'
  | 'CBEBirr'
  | 'MobileMoney'
  | 'BankTransfer'
  | 'Stripe'
  | 'PayPal'
  | 'Wise'
  | 'Custom';

export const SELLER_PAYOUT_METHOD_OPTIONS: {
  value: SellerPayoutMethod;
  label: string;
  placeholder: string;
}[] = [
  {
    value: 'Telebirr',
    label: 'Telebirr',
    placeholder: 'e.g., +251 911 234 567 (Telebirr)',
  },
  {
    value: 'BankTransfer',
    label: 'Bank Account (CBE / Awash / IBAN / ACH)',
    placeholder: 'e.g., CBE 1000123456789 · Account Holder',
  },
  {
    value: 'CBEBirr',
    label: 'CBE Birr',
    placeholder: 'e.g., +251 912 345 678 (CBE Birr)',
  },
  {
    value: 'MobileMoney',
    label: 'M-Pesa / Mobile Money',
    placeholder: 'e.g., +251 7... or Mobile Wallet ID',
  },
  {
    value: 'Stripe',
    label: 'Stripe Connect',
    placeholder: 'e.g., acct_1P... or payouts@domain.com',
  },
  {
    value: 'PayPal',
    label: 'PayPal',
    placeholder: 'e.g., paypal@domain.com',
  },
  {
    value: 'Wise',
    label: 'Wise Multi-Currency',
    placeholder: 'e.g., wise@domain.com or IBAN',
  },
  {
    value: 'Custom',
    label: 'Other Payment Account',
    placeholder: 'Provider name & account number / handle',
  },
];

export interface SavedPayoutAccount {
  id: string;
  method: SellerPayoutMethod;
  providerLabel: string;
  accountHolder: string;
  accountNumber: string;
}

const VALID_PAYOUT_METHODS: SellerPayoutMethod[] = [
  'None',
  'Telebirr',
  'CBEBirr',
  'MobileMoney',
  'BankTransfer',
  'Stripe',
  'PayPal',
  'Wise',
  'Custom',
];

function cleanPayoutToken(input: string, maxLen: number): string {
  return input.replace(/::/g, ' - ').replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

export function serializePayoutAccount(acc: SavedPayoutAccount): string {
  const safeId = cleanPayoutToken(acc.id || `pay_${Date.now()}`, 32).replace(
    /[^a-zA-Z0-9_-]/g,
    ''
  );
  const method: SellerPayoutMethod = VALID_PAYOUT_METHODS.includes(acc.method)
    ? acc.method
    : 'BankTransfer';
  const provider = cleanPayoutToken(acc.providerLabel || method, 48);
  const holder = cleanPayoutToken(acc.accountHolder || '', 60);
  const number = cleanPayoutToken(acc.accountNumber || '', 80);
  return `${safeId}::${method}::${provider}::${holder}::${number}`.slice(0, 240);
}

export function parsePayoutAccounts(
  entries?: string[],
  fallbackMethod?: SellerPayoutMethod,
  fallbackAccount?: string,
  fallbackHolder?: string
): SavedPayoutAccount[] {
  const parsed: SavedPayoutAccount[] = [];
  if (Array.isArray(entries)) {
    for (const raw of entries) {
      if (typeof raw !== 'string' || !raw.trim()) continue;
      const parts = raw.split('::');
      if (parts.length >= 5) {
        const rawMethod = parts[1] as SellerPayoutMethod;
        const method: SellerPayoutMethod = VALID_PAYOUT_METHODS.includes(rawMethod)
          ? rawMethod
          : 'BankTransfer';
        const accountNumber = parts.slice(4).join('::').trim();
        if (!accountNumber) continue;
        parsed.push({
          id: parts[0].trim() || `pay_${parsed.length + 1}`,
          method,
          providerLabel: parts[2].trim() || method,
          accountHolder: parts[3].trim(),
          accountNumber,
        });
      }
    }
  }
  if (
    parsed.length === 0 &&
    fallbackAccount &&
    fallbackAccount.trim() &&
    fallbackMethod &&
    fallbackMethod !== 'None'
  ) {
    parsed.push({
      id: 'pay_primary',
      method: fallbackMethod,
      providerLabel: fallbackMethod,
      accountHolder: fallbackHolder || '',
      accountNumber: fallbackAccount.trim(),
    });
  }
  return parsed;
}

export function formatPayoutSummary(acc: SavedPayoutAccount): string {
  const label = acc.providerLabel || acc.method;
  const holderPart = acc.accountHolder ? ` (${acc.accountHolder})` : '';
  return `${label}: ${acc.accountNumber}${holderPart}`.slice(0, 160);
}

export type PayoutSettlementStatus =
  | 'pending'
  | 'paid_out'
  | 'not_applicable';

export type AnalyticsEventType =
  | 'post_view'
  | 'affiliate_click'
  | 'product_view'
  | 'bag_add'
  | 'promo_apply'
  | 'order_placed';

export type AnalyticsChannel =
  | 'journal'
  | 'blog'
  | 'store'
  | 'affiliate'
  | 'services'
  | 'campaigns';

export type AnnouncementTargetSection =
  | 'store'
  | 'journal'
  | 'blog'
  | 'products'
  | 'services';

export interface AffiliateOffer {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  kind: OfferKind;
  platform: AffiliatePlatform;
  category: string;
  priceLabel: string;
  commissionNote: string;
  affiliateUrl: string;
  imageKey: string;
  videoUrl?: string;
  summary: string;
  highlights: string[];
  status: PublishStatus;
  isSeed?: boolean;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface BlogPost {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  subtitle: string;
  slug: string;
  category: PostCategory;
  readTimeMinutes: number;
  coverImageKey: string;
  content: string;
  theme?: BlogColorTheme;
  attachedOfferIds: string[];
  disclosureText: string;
  featured: boolean;
  status: PublishStatus;
  publishedLabel: string;
  isSeed?: boolean;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface ProductPriceOption {
  id: string;
  label: string;
  priceCents: number;
  compareAtCents: number;
}

export function serializePriceOption(opt: ProductPriceOption): string {
  const safeId = (opt.id || `opt_${Date.now()}`)
    .replace(/::/g, '-')
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 28) || 'opt';
  const safeLabel = (opt.label || 'Standard')
    .replace(/::/g, ' - ')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, 64);
  const safePrice = Math.max(
    100,
    Math.min(10000000, Math.round(Number(opt.priceCents) || 1000))
  );
  const rawCompare = Math.max(
    0,
    Math.min(10000000, Math.round(Number(opt.compareAtCents) || 0))
  );
  const safeCompare = rawCompare > safePrice ? rawCompare : 0;
  return `${safeId}::${safeLabel}::${safePrice}::${safeCompare}`.slice(0, 140);
}

export function parsePriceOptions(entries?: unknown): ProductPriceOption[] {
  if (!Array.isArray(entries)) return [];
  const parsed: ProductPriceOption[] = [];
  for (const raw of entries) {
    if (parsed.length >= 6) break;
    if (typeof raw === 'string') {
      const parts = raw.split('::');
      if (parts.length < 3) continue;
      const label = parts[1].trim();
      const priceCents = Math.round(Number(parts[2]));
      const compareAtCents = Math.round(Number(parts[3] || 0));
      if (!label || !Number.isFinite(priceCents) || priceCents < 100) continue;
      parsed.push({
        id: parts[0].trim() || `opt_${parsed.length + 1}`,
        label: label.slice(0, 64),
        priceCents: Math.min(10000000, priceCents),
        compareAtCents:
          Number.isFinite(compareAtCents) && compareAtCents > priceCents
            ? Math.min(10000000, compareAtCents)
            : 0,
      });
    } else if (raw && typeof raw === 'object') {
      const obj = raw as Partial<ProductPriceOption>;
      const label = String(obj.label || '').trim();
      const priceCents = Math.round(Number(obj.priceCents || 0));
      const compareAtCents = Math.round(Number(obj.compareAtCents || 0));
      if (!label || !Number.isFinite(priceCents) || priceCents < 100) continue;
      parsed.push({
        id: String(obj.id || `opt_${parsed.length + 1}`).slice(0, 28),
        label: label.slice(0, 64),
        priceCents: Math.min(10000000, priceCents),
        compareAtCents:
          Number.isFinite(compareAtCents) && compareAtCents > priceCents
            ? Math.min(10000000, compareAtCents)
            : 0,
      });
    }
  }
  return parsed;
}

export interface DirectProduct {
  id: string;
  sellerId: string;
  sellerName: string;
  title: string;
  subtitle: string;
  kind: DirectProductKind;
  category: string;
  sku: string;
  priceCents: number;
  compareAtCents: number;
  priceOptions?: ProductPriceOption[];
  stockCount: number;
  badgeLabel: string;
  imageKey: string;
  videoUrl?: string;
  digitalFileUrl?: string;
  digitalFileName?: string;
  digitalFileType?: string;
  hasDigitalAsset?: boolean;
  approvalStatus?: ProductApprovalStatus;
  moderationNote?: string;
  lastOrderRef?: string;
  contactChannel?: 'cart' | 'telegram' | 'whatsapp' | 'email';
  contactTelegram?: string;
  contactWhatsApp?: string;
  contactEmail?: string;
  summary: string;
  highlights: string[];
  deliveryNote: string;
  featured: boolean;
  status: PublishStatus;
  isSeed?: boolean;
  createdAtMs: number;
  updatedAtMs: number;
}

export function getProductEffectivePriceRange(product: DirectProduct): {
  minCents: number;
  maxCents: number;
  hasOptions: boolean;
} {
  const opts = product.priceOptions || [];
  if (opts.length === 0) {
    return {
      minCents: product.priceCents,
      maxCents: product.priceCents,
      hasOptions: false,
    };
  }
  let minCents = opts[0].priceCents;
  let maxCents = opts[0].priceCents;
  for (const o of opts) {
    if (o.priceCents < minCents) minCents = o.priceCents;
    if (o.priceCents > maxCents) maxCents = o.priceCents;
  }
  return {
    minCents,
    maxCents,
    hasOptions: opts.length > 0,
  };
}

export interface DeliveredDigitalAsset {
  url: string;
  fileName: string;
  fileType: string;
}

export interface MarketingCampaign {
  id: string;
  authorId: string;
  title: string;
  description: string;
  promoCode: string;
  discountPercent: number;
  minOrderCents: number;
  channel: CampaignChannel;
  featuredProductId: string;
  ctaLabel: string;
  expiresLabel: string;
  status: PublishStatus;
  isSeed?: boolean;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface DirectOrder {
  id: string;
  buyerId: string;
  sellerId: string;
  sellerName?: string;
  orderNumber: string;
  buyerName: string;
  buyerEmail: string;
  shippingAddress: string;
  paymentMethod?: CustomerPaymentMethod;
  paymentReference?: string;
  productIds: string[];
  itemsSummary: string;
  itemCount: number;
  fulfillmentType: 'physical' | 'digital' | 'mixed';
  promoCode: string;
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  totalCents: number;
  platformFeeCents?: number;
  sellerPayoutCents?: number;
  payoutStatus?: PayoutSettlementStatus;
  sellerPayoutDetails?: string;
  payoutNote?: string;
  fulfillmentNote: string;
  status: OrderFulfillmentStatus;
  deliveredDigitalAssets?: Record<string, DeliveredDigitalAsset>;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface SiteConfig {
  siteTagline: string;
  announcementEnabled: boolean;
  announcementText: string;
  announcementCtaLabel: string;
  announcementTargetSection: AnnouncementTargetSection;
  freeShippingThresholdCents: number;
  flatShippingCents: number;
  defaultDisclosureText: string;
  storeCheckoutEnabled: boolean;
  blogEnabled: boolean;
  storeEnabled: boolean;
  productAffiliateEnabled: boolean;
  serviceAffiliateEnabled: boolean;
  showStarterSeeds: boolean;
  hiddenSeedIds?: string[];
  aboutMission?: string;
  aboutStory?: string;
  contactEmail?: string;
  contactTelegram?: string;
  contactPhone?: string;
  contactLocation?: string;
  privacyPolicySummary?: string;
  adsenseEnabled?: boolean;
  adsensePublisherId?: string;
  adsenseBlogSlotId?: string;
  adsenseDirectorySlotId?: string;
  cookieConsentEnabled?: boolean;
  updatedBy: string;
  updatedAtMs: number;
}

export type ContactIssueCategory =
  | 'general'
  | 'order_support'
  | 'seller_payout'
  | 'affiliate_partnership'
  | 'privacy_issue';

export type ContactMessageStatus = 'unread' | 'in_review' | 'resolved';

export const CONTACT_CATEGORY_OPTIONS: {
  value: ContactIssueCategory;
  label: string;
  hint: string;
}[] = [
  {
    value: 'general',
    label: 'General Editorial or Platform Inquiry',
    hint: 'Questions about Pickras stories, feedback, or general inquiries.',
  },
  {
    value: 'order_support',
    label: 'Store Order & Digital Download Support',
    hint: 'Help with a guest or member order, courier tracking, or digital file access.',
  },
  {
    value: 'seller_payout',
    label: 'Creator Seller Account & Payouts',
    hint: 'Questions regarding seller onboarding, product moderation, or payout settlement.',
  },
  {
    value: 'affiliate_partnership',
    label: 'Product / Service Affiliate & Sponsorships',
    hint: 'Partner listings, brand collaborations, or affiliate link disclosures.',
  },
  {
    value: 'privacy_issue',
    label: 'Private Issue, Account Security or Data Request',
    hint: 'Confidential privacy concerns, personal data deletion/access requests, or sensitive account issues.',
  },
];

export interface ContactMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderEmail: string;
  category: ContactIssueCategory;
  orderNumber: string;
  subject: string;
  message: string;
  status: ContactMessageStatus;
  adminNote: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface AnalyticsEvent {
  id: string;
  actorId: string;
  actorScope: 'customer' | 'creator';
  targetOwnerId: string;
  eventType: AnalyticsEventType;
  channel: AnalyticsChannel;
  targetId: string;
  targetTitle: string;
  platform: string;
  valueCents: number;
  createdAtMs: number;
}

export interface AdminRecord {
  uid: string;
  grantedBy: string;
  createdAtMs: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
  optionId?: string;
  optionLabel?: string;
  optionPriceCents?: number;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  bio: string;
  isSeller?: boolean;
  sellerStatus?: SellerAccountStatus;
  storeName?: string;
  createdAtMs?: number;
  updatedAtMs?: number;
}

export interface UserPrivateInfo {
  uid: string;
  email: string;
  defaultAmazonTag: string;
  defaultDigistoreId: string;
  payoutMethod?: SellerPayoutMethod;
  payoutAccount?: string;
  payoutAccounts?: string[];
}

export type ActiveSection =
  | 'blog'
  | 'journal'
  | 'store'
  | 'products'
  | 'services'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'write'
  | 'studio';
