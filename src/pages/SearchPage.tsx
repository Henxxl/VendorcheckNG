import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useVendorSearch } from '../hooks/useVendors';
import VendorCard from '../components/vendor/VendorCard';
import { SkeletonCard, EmptyState } from '../components/ui/TrustBadge';
import type { SearchFilters, VendorCategory, TrustTier } from '../types';
import clsx from 'clsx';

const CATEGORIES: { value: VendorCategory | ''; label: string }[] = [
  { value: '', label: 'All categories' },
  { value: 'fashion',     label: 'Fashion' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'food',        label: 'Food & Catering' },
  { value: 'beauty',      label: 'Beauty' },
  { value: 'services',    label: 'Services' },
  { value: 'gadgets',     label: 'Gadgets' },
  { value: 'vehicles',    label: 'Vehicles' },
  { value: 'other',       label: 'Other' },
];

const TIER_FILTERS: { value: TrustTier | 'all'; label: string; cls: string }[] = [
  { value: 'all',     label: 'All',     cls: 'bg-gray-100 text-gray-700 hover:bg-gray-200' },
  { value: 'safe',    label: 'Trusted', cls: 'bg-safe-50 text-safe-700 hover:bg-safe-100' },
  { value: 'caution', label: 'Caution', cls: 'bg-caution-50 text-caution-700 hover:bg-caution-100' },
  { value: 'risky',   label: 'Risky',   cls: 'bg-risky-50 text-risky-700 hover:bg-risky-100' },
];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState<SearchFilters>({
    query:      searchParams.get('q') || '',
    tierFilter: 'all',
    category:   undefined,
  });
  const [inputValue, setInputValue] = useState(filters.query);

  const { data, isLoading, isFetching } = useVendorSearch(filters, filters.query.length >= 2);

  useEffect(() => {
    const q = searchParams.get('q') || '';
    if (q) { setInputValue(q); setFilters(f => ({ ...f, query: q })); }
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setFilters(f => ({ ...f, query: inputValue.trim() }));
    setSearchParams({ q: inputValue.trim() });
  }

  function clearSearch() {
    setInputValue('');
    setFilters(f => ({ ...f, query: '' }));
    setSearchParams({});
  }

  const loading = isLoading || isFetching;

  return (
    <div className="page-enter">
      {/* Hero search */}
      <div className="bg-primary-600 px-4 sm:px-6 py-10">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
            Check any vendor before you pay
          </h1>
          <p className="text-primary-100 text-sm mb-6">Search by name, @handle, phone number, or category</p>

          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="flex-1 flex items-center gap-2 bg-white rounded-xl px-4 shadow-hero">
              <Search size={18} className="text-gray-400 shrink-0" />
              <input
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                placeholder="e.g. AminaFashion, @quickdlv_lagos, +234..."
                className="flex-1 py-3.5 text-sm outline-none bg-transparent"
                autoFocus
              />
              {inputValue && (
                <button type="button" onClick={clearSearch} className="text-gray-400 hover:text-gray-600">
                  <X size={16} />
                </button>
              )}
            </div>
            <button type="submit" className="bg-white text-primary-600 font-semibold px-5 py-3 rounded-xl hover:bg-primary-50 transition-colors shadow">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-100 px-4 sm:px-6 py-3">
        <div className="max-w-4xl mx-auto flex items-center gap-3 flex-wrap">
          {/* Tier filters */}
          <div className="flex gap-2 flex-wrap">
            {TIER_FILTERS.map(t => (
              <button
                key={t.value}
                onClick={() => setFilters(f => ({ ...f, tierFilter: t.value }))}
                className={clsx(
                  'text-xs font-semibold px-3 py-1.5 rounded-full transition-colors',
                  filters.tierFilter === t.value
                    ? t.cls + ' ring-2 ring-offset-1 ring-current'
                    : t.cls
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="ml-auto flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 transition-colors"
          >
            <SlidersHorizontal size={14} />
            Filters
          </button>
        </div>

        {showFilters && (
          <div className="max-w-4xl mx-auto pt-3 pb-1 flex items-center gap-3 flex-wrap border-t border-gray-50 mt-3">
            <label className="text-xs text-gray-500 font-medium">Category:</label>
            <select
              value={filters.category ?? ''}
              onChange={e => setFilters(f => ({ ...f, category: (e.target.value as VendorCategory) || undefined }))}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 outline-none focus:border-primary-500 bg-white"
            >
              {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>

            <label className="text-xs text-gray-500 font-medium ml-2">Min score:</label>
            <input
              type="number"
              min={0} max={100}
              value={filters.minScore ?? ''}
              onChange={e => setFilters(f => ({ ...f, minScore: e.target.value ? Number(e.target.value) : undefined }))}
              placeholder="0"
              className="w-20 text-sm border border-gray-200 rounded-lg px-3 py-1.5 outline-none focus:border-primary-500"
            />
          </div>
        )}
      </div>

      {/* Results */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        {/* Results count */}
        {data && filters.query.length >= 2 && (
          <p className="text-sm text-gray-400 mb-4">
            {loading ? 'Searching...' : `${data.total} vendor${data.total !== 1 ? 's' : ''} found for "${data.query}"`}
          </p>
        )}

        {filters.query.length < 2 && (
          <p className="text-sm text-gray-400 mb-4">
            {filters.query.length === 0 ? 'Type a name, handle, or phone number to search' : 'Keep typing...'}
          </p>
        )}

        {/* Loading skeletons */}
        {loading && (
          <div className="space-y-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {/* Results grid */}
        {!loading && data && data.vendors.length > 0 && (
          <div className="space-y-4">
            {data.vendors.map(v => <VendorCard key={v.id} vendor={v} />)}
          </div>
        )}

        {/* Empty state */}
        {!loading && data && data.vendors.length === 0 && filters.query.length >= 2 && (
          <EmptyState
            icon={<Search size={28} />}
            title={`No vendors found for "${filters.query}"`}
            subtitle="Try a different name, handle, or category. If this is a new vendor, they may not be in our database yet."
          />
        )}

        {/* Initial state — show popular vendors */}
        {!loading && !data && filters.query.length < 2 && (
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Recently verified</p>
            <div className="space-y-4">
              {/* Show all mock vendors as suggestions */}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
