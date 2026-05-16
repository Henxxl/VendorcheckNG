import axios from 'axios';
import type {
  Vendor, SearchFilters, SearchResult,
  SquadPaymentInitiation, SquadPaymentResponse,
  VendorRegistrationForm, PlatformStats, ActivityItem
} from '../types';
import { MOCK_VENDORS, MOCK_ACTIVITY, MOCK_STATS, getTier } from '../data/mockData';

// ─── Axios Instances ──────────────────────────────────────────────────────────

const vendorApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Squad API client — uncomment when backend proxy is ready
// const squadApi = axios.create({
//   baseURL: import.meta.env.VITE_SQUAD_PROXY_URL || '/api/squad',
//   timeout: 10000,
//   headers: { 'Content-Type': 'application/json' },
// });

// ─── Interceptors ─────────────────────────────────────────────────────────────

vendorApi.interceptors.response.use(
  res => res,
  err => {
    console.error('[VendorAPI Error]', err?.response?.data || err.message);
    return Promise.reject(err);
  }
);

// ─── Vendor Search API ────────────────────────────────────────────────────────

export async function searchVendors(filters: SearchFilters): Promise<SearchResult> {
  // TODO: replace with real API call: vendorApi.get('/vendors/search', { params: filters })
  await delay(600); // simulate network

  const q = filters.query.toLowerCase().trim();
  let results = MOCK_VENDORS;

  if (q) {
    results = results.filter(v =>
      v.name.toLowerCase().includes(q) ||
      v.platforms.some(p => p.handle.toLowerCase().includes(q)) ||
      v.category.toLowerCase().includes(q) ||
      v.tags?.some(t => t.toLowerCase().includes(q))
    );
  }

  if (filters.category) {
    results = results.filter(v => v.category === filters.category);
  }

  if (filters.tierFilter && filters.tierFilter !== 'all') {
    results = results.filter(v => v.trustScore.tier === filters.tierFilter);
  }

  if (filters.minScore !== undefined) {
    results = results.filter(v => v.trustScore.overall >= (filters.minScore ?? 0));
  }

  return {
    vendors: results,
    total: results.length,
    query: filters.query,
    executionTimeMs: 600,
  };
}

// ─── Vendor Detail API ────────────────────────────────────────────────────────

export async function getVendorById(id: string): Promise<Vendor> {
  // TODO: vendorApi.get(`/vendors/${id}`)
  await delay(400);
  const vendor = MOCK_VENDORS.find(v => v.id === id);
  if (!vendor) throw new Error(`Vendor ${id} not found`);
  return vendor;
}

export async function getVendorByHandle(handle: string): Promise<Vendor | null> {
  // TODO: vendorApi.get('/vendors/lookup', { params: { handle } })
  await delay(800);
  const normalized = handle.replace('@', '').toLowerCase();
  return MOCK_VENDORS.find(v =>
    v.platforms.some(p => p.handle.replace('@', '').toLowerCase().includes(normalized))
  ) ?? null;
}

// ─── Trust Score API ──────────────────────────────────────────────────────────

export async function refreshTrustScore(vendorId: string): Promise<Vendor> {
  // TODO: vendorApi.post(`/vendors/${vendorId}/refresh-score`)
  await delay(1200);
  const vendor = MOCK_VENDORS.find(v => v.id === vendorId);
  if (!vendor) throw new Error('Vendor not found');

  // Simulate slight score recalculation
  const jitter = Math.floor(Math.random() * 5) - 2;
  const newScore = Math.max(0, Math.min(100, vendor.trustScore.overall + jitter));
  return {
    ...vendor,
    trustScore: {
      ...vendor.trustScore,
      overall: newScore,
      tier: getTier(newScore),
      lastUpdated: new Date().toISOString(),
    },
  };
}

// ─── Squad API Integration ────────────────────────────────────────────────────

/**
 * Initiates a payment to a verified vendor through Squad API.
 * Your backend proxies this to Squad's /transaction/initiate endpoint.
 *
 * Real Squad endpoint:
 * POST https://api.squadco.com/transaction/initiate
 * Authorization: Bearer {SQUAD_SECRET_KEY}
 */
export async function initiateSquadPayment(
  payload: SquadPaymentInitiation
): Promise<SquadPaymentResponse> {
  try {
    // TODO: const res = await squadApi.post('/initiate', payload);
    // return res.data;

    await delay(1000);
    return {
      success: true,
      checkoutUrl: `https://checkout.squadco.com/pay/${payload.reference}`,
      transactionRef: payload.reference,
      message: 'Payment initiated successfully',
    };
  } catch (err) {
    console.error('[Squad Payment Error]', err);
    throw new Error('Failed to initiate payment. Please try again.');
  }
}

/**
 * Verify a Squad transaction status.
 * GET https://api.squadco.com/transaction/verify/{transaction_ref}
 */
export async function verifySquadTransaction(transactionRef: string) {
  // TODO: const res = await squadApi.get(`/verify/${transactionRef}`);
  await delay(500);
  return { status: 'success', transactionRef, amount: 0 };
}

/**
 * Pull Squad transaction history for a merchant — used to compute trust signals.
 * This runs server-side on a cron job, not client-side.
 */
export async function fetchMerchantTransactionHistory(merchantId: string) {
  // TODO: squadApi.get(`/merchant/${merchantId}/transactions`)
  await delay(300);
  return MOCK_VENDORS.find(v => v.squadData?.merchantId === merchantId)?.squadData;
}

// ─── Vendor Registration ──────────────────────────────────────────────────────

export async function registerVendor(
  _form: VendorRegistrationForm
): Promise<{ vendorId: string; message: string }> {
  // TODO: vendorApi.post('/vendors/register', form)
  await delay(1500);
  const id = `v${Date.now()}`;
  return {
    vendorId: id,
    message: 'Registration successful. Your trust score will be built as you process payments via Squad.',
  };
}

export async function connectSquadAccount(
  _vendorId: string,
  _merchantId: string
): Promise<{ success: boolean; message: string }> {
  // TODO: vendorApi.post(`/vendors/${vendorId}/connect-squad`, { merchantId })
  await delay(1000);
  return { success: true, message: 'Squad account connected. Your trust score will update within 24 hours.' };
}

// ─── Activity & Stats ─────────────────────────────────────────────────────────

export async function getActivityFeed(): Promise<ActivityItem[]> {
  await delay(300);
  return MOCK_ACTIVITY;
}

export async function getPlatformStats(): Promise<PlatformStats> {
  await delay(200);
  return MOCK_STATS;
}

// ─── Report a Vendor ─────────────────────────────────────────────────────────

export async function reportVendor(
  _vendorId: string,
  _reason: string,
  _details: string
): Promise<{ reportId: string }> {
  // TODO: vendorApi.post(`/vendors/${vendorId}/report`, { reason, details })
  await delay(800);
  return { reportId: `RPT_${Date.now()}` };
}

// ─── Util ─────────────────────────────────────────────────────────────────────

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
