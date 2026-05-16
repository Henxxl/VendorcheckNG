// ─── Trust Score Types ────────────────────────────────────────────────────────

export type TrustTier = 'safe' | 'caution' | 'risky';

export interface SignalScore {
  key: string;
  label: string;
  description: string;
  score: number;        // 0–100
  weight: number;       // percentage weight in final score
  tier: TrustTier;
  icon: string;
  detail?: string;
}

export interface VendorTrustScore {
  overall: number;      // 0–100 weighted aggregate
  tier: TrustTier;
  signals: SignalScore[];
  lastUpdated: string;  // ISO timestamp
  verifiedTransactions: number;
}

// ─── Vendor Types ─────────────────────────────────────────────────────────────

export type Platform = 'instagram' | 'whatsapp' | 'jiji' | 'twitter' | 'facebook';

export interface VendorPlatform {
  name: Platform;
  handle: string;
  url?: string;
  verified: boolean;
  followerCount?: number;
  accountAgeDays: number;
}

export interface SquadPaymentData {
  merchantId: string;
  totalTransactions: number;
  totalVolume: number;          // in kobo
  successRate: number;          // 0–100
  chargebacks: number;
  lastTransactionAt: string;    // ISO timestamp
  linkedSince: string;          // ISO timestamp
  verified: boolean;
}

export interface Vendor {
  id: string;
  name: string;
  initials: string;
  category: VendorCategory;
  description?: string;
  platforms: VendorPlatform[];
  phone?: string;
  bvnVerified: boolean;
  registeredAt: string;         // ISO timestamp
  trustScore: VendorTrustScore;
  squadData?: SquadPaymentData;
  reportCount: number;
  imageUrl?: string;
  location?: string;            // e.g. "Lagos, Nigeria"
  tags?: string[];
}

export type VendorCategory =
  | 'fashion'
  | 'electronics'
  | 'food'
  | 'beauty'
  | 'services'
  | 'gadgets'
  | 'vehicles'
  | 'real_estate'
  | 'other';

// ─── Registration Types ───────────────────────────────────────────────────────

export interface VendorRegistrationForm {
  businessName: string;
  category: VendorCategory;
  description: string;
  phone: string;
  email: string;
  location: string;
  platforms: {
    instagram?: string;
    whatsapp?: string;
    jiji?: string;
    twitter?: string;
    facebook?: string;
  };
  squadMerchantId?: string;
  agreeToTerms: boolean;
}

// ─── Search Types ─────────────────────────────────────────────────────────────

export interface SearchFilters {
  query: string;
  category?: VendorCategory;
  platform?: Platform;
  minScore?: number;
  tierFilter?: TrustTier | 'all';
}

export interface SearchResult {
  vendors: Vendor[];
  total: number;
  query: string;
  executionTimeMs: number;
}

// ─── Squad API Types ──────────────────────────────────────────────────────────

export interface SquadPaymentInitiation {
  amount: number;               // in kobo
  currency: 'NGN';
  vendorMerchantId: string;
  customerEmail: string;
  customerName: string;
  reference: string;
  callbackUrl: string;
  metadata: {
    vendorCheckId: string;
    vendorName: string;
    trustScore: number;
    trustTier: TrustTier;
  };
}

export interface SquadPaymentResponse {
  success: boolean;
  checkoutUrl: string;
  transactionRef: string;
  message: string;
}

// ─── Activity Feed ────────────────────────────────────────────────────────────

export interface ActivityItem {
  id: string;
  type: TrustTier | 'info';
  message: string;
  vendorName?: string;
  timestamp: string;
  amount?: number;
}

// ─── Platform Stats ───────────────────────────────────────────────────────────

export interface PlatformStats {
  vendorsVerifiedToday: number;
  fraudPrevented: number;       // in kobo
  scamAlertsIssued: number;
  cautionFlagsActive: number;
  totalVendors: number;
}
