import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { SearchFilters, VendorRegistrationForm, SquadPaymentInitiation } from '../types';
import {
  searchVendors, getVendorById, refreshTrustScore,
  registerVendor, connectSquadAccount, initiateSquadPayment,
  getActivityFeed, getPlatformStats, reportVendor,
} from '../api/vendorApi';

// ─── Query Keys ───────────────────────────────────────────────────────────────

export const queryKeys = {
  vendors:       (filters: SearchFilters) => ['vendors', filters] as const,
  vendor:        (id: string)             => ['vendor', id] as const,
  activity:      ()                       => ['activity'] as const,
  stats:         ()                       => ['stats'] as const,
};

// ─── Vendor Search ────────────────────────────────────────────────────────────

export function useVendorSearch(filters: SearchFilters, enabled = true) {
  return useQuery({
    queryKey: queryKeys.vendors(filters),
    queryFn:  () => searchVendors(filters),
    enabled:  enabled && filters.query.length >= 2,
    staleTime: 30_000,
    placeholderData: (prev) => prev,
  });
}

// ─── Vendor Detail ────────────────────────────────────────────────────────────

export function useVendor(id: string) {
  return useQuery({
    queryKey: queryKeys.vendor(id),
    queryFn:  () => getVendorById(id),
    enabled:  !!id,
    staleTime: 60_000,
  });
}

// ─── Refresh Trust Score ──────────────────────────────────────────────────────

export function useRefreshScore(vendorId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => refreshTrustScore(vendorId),
    onSuccess: (updatedVendor) => {
      qc.setQueryData(queryKeys.vendor(vendorId), updatedVendor);
    },
  });
}

// ─── Squad Payment ────────────────────────────────────────────────────────────

export function useSquadPayment() {
  return useMutation({
    mutationFn: (payload: SquadPaymentInitiation) => initiateSquadPayment(payload),
    onSuccess: (data) => {
      if (data.checkoutUrl) {
        window.open(data.checkoutUrl, '_blank', 'noopener,noreferrer');
      }
    },
  });
}

// ─── Vendor Registration ──────────────────────────────────────────────────────

export function useRegisterVendor() {
  return useMutation({
    mutationFn: (form: VendorRegistrationForm) => registerVendor(form),
  });
}

export function useConnectSquad() {
  return useMutation({
    mutationFn: ({ vendorId, merchantId }: { vendorId: string; merchantId: string }) =>
      connectSquadAccount(vendorId, merchantId),
  });
}

// ─── Activity & Stats ─────────────────────────────────────────────────────────

export function useActivityFeed() {
  return useQuery({
    queryKey: queryKeys.activity(),
    queryFn:  getActivityFeed,
    refetchInterval: 30_000,
    staleTime: 15_000,
  });
}

export function usePlatformStats() {
  return useQuery({
    queryKey: queryKeys.stats(),
    queryFn:  getPlatformStats,
    staleTime: 60_000,
  });
}

// ─── Report Vendor ────────────────────────────────────────────────────────────

export function useReportVendor() {
  return useMutation({
    mutationFn: ({ vendorId, reason, details }: { vendorId: string; reason: string; details: string }) =>
      reportVendor(vendorId, reason, details),
  });
}
