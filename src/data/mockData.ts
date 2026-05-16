import type { Vendor, ActivityItem, PlatformStats, TrustTier } from '../types';

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getTier(score: number): TrustTier {
  if (score >= 70) return 'safe';
  if (score >= 40) return 'caution';
  return 'risky';
}

export function formatNaira(kobo: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency', currency: 'NGN', maximumFractionDigits: 0,
  }).format(kobo / 100);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-NG', {
    day: 'numeric', month: 'short', year: 'numeric',
  }).format(new Date(iso));
}

export function getInitials(name: string): string {
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

// ─── Mock Vendors ─────────────────────────────────────────────────────────────

export const MOCK_VENDORS: Vendor[] = [
  {
    id: 'v001',
    name: 'AminaFashion NG',
    initials: 'AF',
    category: 'fashion',
    description: 'Premium Ankara and ready-to-wear fashion. Ships nationwide. Based in Lagos Island.',
    location: 'Lagos Island, Lagos',
    tags: ['Ankara', 'Ready-to-wear', 'Accessories'],
    platforms: [
      { name: 'instagram', handle: '@aminafashion_ng', verified: true, followerCount: 12400, accountAgeDays: 1080 },
      { name: 'whatsapp', handle: '+234 801 234 5678', verified: true, accountAgeDays: 900 },
    ],
    phone: '+2348012345678',
    bvnVerified: true,
    registeredAt: '2023-01-15T10:00:00Z',
    reportCount: 2,
    trustScore: {
      overall: 87,
      tier: 'safe',
      lastUpdated: new Date(Date.now() - 3600000).toISOString(),
      verifiedTransactions: 38,
      signals: [
        { key: 'squad_transactions', label: 'Squad transaction history', description: '38 verified payments in 90 days, 0 chargebacks', score: 95, weight: 25, tier: 'safe', icon: 'CreditCard', detail: 'Last payment received 6 hours ago' },
        { key: 'account_age', label: 'Account age', description: 'Instagram active for 3 years, WhatsApp for 2.5 years', score: 88, weight: 15, tier: 'safe', icon: 'Calendar', detail: 'Oldest account: Jan 2021' },
        { key: 'delivery_feedback', label: 'Delivery feedback', description: '2 complaints out of 41 orders (95% satisfaction)', score: 90, weight: 20, tier: 'safe', icon: 'Package', detail: 'Both complaints resolved within 48h' },
        { key: 'image_check', label: 'Product image check', description: 'All 24 product images are original — no stolen content', score: 85, weight: 20, tier: 'safe', icon: 'Image', detail: 'Vision AI scanned 24 images' },
        { key: 'nlp_reviews', label: 'NLP review sentiment', description: '94% positive tone across 103 reviews', score: 82, weight: 10, tier: 'safe', icon: 'MessageSquare', detail: 'Genuine engagement pattern detected' },
        { key: 'phone_bvn', label: 'Phone & BVN verification', description: 'Phone linked to active BVN-verified bank account', score: 80, weight: 10, tier: 'safe', icon: 'Phone', detail: 'GTBank account verified' },
      ],
    },
    squadData: {
      merchantId: 'SQ_MERCH_001',
      totalTransactions: 38,
      totalVolume: 184500000,
      successRate: 100,
      chargebacks: 0,
      lastTransactionAt: new Date(Date.now() - 21600000).toISOString(),
      linkedSince: '2023-02-01T00:00:00Z',
      verified: true,
    },
  },
  {
    id: 'v002',
    name: 'TechGadgets Abuja',
    initials: 'TG',
    category: 'electronics',
    description: 'Phones, laptops, accessories. Original products only. Located in Wuse 2.',
    location: 'Wuse 2, Abuja',
    tags: ['Phones', 'Laptops', 'Accessories'],
    platforms: [
      { name: 'jiji', handle: 'TechGadgetsAbuja', verified: false, accountAgeDays: 180 },
      { name: 'whatsapp', handle: '+234 809 876 5432', verified: false, accountAgeDays: 120 },
    ],
    phone: '+2348098765432',
    bvnVerified: false,
    registeredAt: '2024-11-20T00:00:00Z',
    reportCount: 3,
    trustScore: {
      overall: 54,
      tier: 'caution',
      lastUpdated: new Date(Date.now() - 7200000).toISOString(),
      verifiedTransactions: 4,
      signals: [
        { key: 'squad_transactions', label: 'Squad transaction history', description: 'Only 4 Squad payments — limited data available', score: 40, weight: 25, tier: 'caution', icon: 'CreditCard', detail: 'Insufficient history to establish trust' },
        { key: 'account_age', label: 'Account age', description: 'Jiji account only 6 months old', score: 50, weight: 15, tier: 'caution', icon: 'Calendar', detail: 'Account created Nov 2024' },
        { key: 'delivery_feedback', label: 'Delivery feedback', description: '3 unresolved complaints flagged by buyers', score: 45, weight: 20, tier: 'caution', icon: 'Package', detail: '1 complaint still open' },
        { key: 'image_check', label: 'Product image check', description: '2 of 8 product images found on other websites', score: 30, weight: 20, tier: 'risky', icon: 'Image', detail: 'Images matched AliExpress listings' },
        { key: 'nlp_reviews', label: 'NLP review sentiment', description: 'Mixed reviews — 58% positive, 42% negative', score: 58, weight: 10, tier: 'caution', icon: 'MessageSquare', detail: 'Some reviews appear inauthentic' },
        { key: 'phone_bvn', label: 'Phone & BVN verification', description: 'Phone verified but BVN not linked', score: 55, weight: 10, tier: 'caution', icon: 'Phone', detail: 'Complete BVN linking to improve score' },
      ],
    },
    squadData: {
      merchantId: 'SQ_MERCH_002',
      totalTransactions: 4,
      totalVolume: 8400000,
      successRate: 75,
      chargebacks: 1,
      lastTransactionAt: new Date(Date.now() - 432000000).toISOString(),
      linkedSince: '2024-12-01T00:00:00Z',
      verified: false,
    },
  },
  {
    id: 'v003',
    name: 'QuickDelivery Lagos',
    initials: 'QD',
    category: 'other',
    description: 'Fast delivery of all goods across Lagos. Best prices guaranteed.',
    location: 'Lagos (unverified)',
    tags: ['Delivery', 'General'],
    platforms: [
      { name: 'instagram', handle: '@quickdlv_lagos', verified: false, followerCount: 890, accountAgeDays: 21 },
      { name: 'jiji', handle: 'QuickDeliveryLagos', verified: false, accountAgeDays: 14 },
    ],
    phone: '+234 800 000 0000',
    bvnVerified: false,
    registeredAt: '2026-04-25T00:00:00Z',
    reportCount: 7,
    trustScore: {
      overall: 19,
      tier: 'risky',
      lastUpdated: new Date(Date.now() - 1800000).toISOString(),
      verifiedTransactions: 0,
      signals: [
        { key: 'squad_transactions', label: 'Squad transaction history', description: 'Zero Squad API payment records found', score: 0, weight: 25, tier: 'risky', icon: 'CreditCard', detail: 'No verifiable payment history' },
        { key: 'account_age', label: 'Account age', description: 'Instagram created only 3 weeks ago', score: 8, weight: 15, tier: 'risky', icon: 'Calendar', detail: 'New accounts are high risk' },
        { key: 'delivery_feedback', label: 'Delivery feedback', description: '7 scam reports submitted by Nigerian buyers', score: 5, weight: 20, tier: 'risky', icon: 'Package', detail: 'Reports from buyers in Lagos, Abuja, PH' },
        { key: 'image_check', label: 'Product image check', description: 'All 12 product images stolen from AliExpress', score: 0, weight: 20, tier: 'risky', icon: 'Image', detail: '100% image theft rate — critical signal' },
        { key: 'nlp_reviews', label: 'NLP review sentiment', description: 'No genuine reviews — suspected fake engagement', score: 15, weight: 10, tier: 'risky', icon: 'MessageSquare', detail: 'Engagement pattern matches bot activity' },
        { key: 'phone_bvn', label: 'Phone & BVN verification', description: 'Number flagged in Nigeria fraud database', score: 10, weight: 10, tier: 'risky', icon: 'Phone', detail: 'EFCC watchlist match detected' },
      ],
    },
  },
  {
    id: 'v004',
    name: 'Mama Chukwu Kitchen',
    initials: 'MC',
    category: 'food',
    description: 'Authentic Nigerian meals, catering & weekly meal preps. Port Harcourt delivery.',
    location: 'Port Harcourt, Rivers State',
    tags: ['Catering', 'Meal prep', 'Nigerian cuisine'],
    platforms: [
      { name: 'instagram', handle: '@mamachukwukitchen', verified: true, followerCount: 8200, accountAgeDays: 730 },
      { name: 'whatsapp', handle: '+234 805 111 2222', verified: true, accountAgeDays: 700 },
      { name: 'facebook', handle: 'Mama Chukwu Kitchen', verified: false, accountAgeDays: 800 },
    ],
    phone: '+2348051112222',
    bvnVerified: true,
    registeredAt: '2023-06-10T00:00:00Z',
    reportCount: 0,
    trustScore: {
      overall: 79,
      tier: 'safe',
      lastUpdated: new Date(Date.now() - 900000).toISOString(),
      verifiedTransactions: 22,
      signals: [
        { key: 'squad_transactions', label: 'Squad transaction history', description: '22 successful payments, ₦340K total volume', score: 82, weight: 25, tier: 'safe', icon: 'CreditCard' },
        { key: 'account_age', label: 'Account age', description: 'All accounts over 2 years old', score: 78, weight: 15, tier: 'safe', icon: 'Calendar' },
        { key: 'delivery_feedback', label: 'Delivery feedback', description: 'Zero complaints — 22 for 22 order completion', score: 95, weight: 20, tier: 'safe', icon: 'Package' },
        { key: 'image_check', label: 'Product image check', description: 'All food photos are original and geotagged', score: 88, weight: 20, tier: 'safe', icon: 'Image' },
        { key: 'nlp_reviews', label: 'NLP review sentiment', description: '89% positive reviews, authentic pattern', score: 72, weight: 10, tier: 'safe', icon: 'MessageSquare' },
        { key: 'phone_bvn', label: 'Phone & BVN verification', description: 'Fully verified with Access Bank account', score: 85, weight: 10, tier: 'safe', icon: 'Phone' },
      ],
    },
    squadData: {
      merchantId: 'SQ_MERCH_004',
      totalTransactions: 22,
      totalVolume: 34000000,
      successRate: 100,
      chargebacks: 0,
      lastTransactionAt: new Date(Date.now() - 86400000).toISOString(),
      linkedSince: '2023-07-01T00:00:00Z',
      verified: true,
    },
  },
];

// ─── Activity Feed ────────────────────────────────────────────────────────────

export const MOCK_ACTIVITY: ActivityItem[] = [
  { id: 'a1', type: 'safe',    message: 'AminaFashion NG verified — score 87/100',             vendorName: 'AminaFashion NG',     timestamp: new Date(Date.now() - 120000).toISOString() },
  { id: 'a2', type: 'risky',   message: 'New scam report filed against @fastdelivery24',                                            timestamp: new Date(Date.now() - 300000).toISOString() },
  { id: 'a3', type: 'risky',   message: 'QuickDelivery Lagos flagged — 7th scam report',       vendorName: 'QuickDelivery Lagos', timestamp: new Date(Date.now() - 480000).toISOString() },
  { id: 'a4', type: 'caution', message: 'TechGadgets Abuja caution score updated to 54',       vendorName: 'TechGadgets Abuja',   timestamp: new Date(Date.now() - 720000).toISOString() },
  { id: 'a5', type: 'safe',    message: '₦280,000 fraud prevented — vendor payment blocked',                                        timestamp: new Date(Date.now() - 1080000).toISOString(), amount: 28000000 },
  { id: 'a6', type: 'safe',    message: 'Mama Chukwu Kitchen completed 22nd verified order',  vendorName: 'Mama Chukwu Kitchen', timestamp: new Date(Date.now() - 1500000).toISOString() },
  { id: 'a7', type: 'info',    message: 'New vendor onboarded via Squad API — @abujastyle_ng',                                      timestamp: new Date(Date.now() - 1860000).toISOString() },
  { id: 'a8', type: 'risky',   message: 'Stolen product images detected — @cheapgoods_ng',                                          timestamp: new Date(Date.now() - 2700000).toISOString() },
];

// ─── Platform Stats ───────────────────────────────────────────────────────────

export const MOCK_STATS: PlatformStats = {
  vendorsVerifiedToday: 2847,
  fraudPrevented: 1420000000,  // ₦14.2M in kobo
  scamAlertsIssued: 134,
  cautionFlagsActive: 312,
  totalVendors: 18432,
};
