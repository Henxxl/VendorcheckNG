import { useNavigate } from 'react-router-dom';
import { MapPin, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import type { Vendor } from '../../types';
import { TrustBadge, ScoreDisplay, SignalPill } from '../ui/TrustBadge';

const CATEGORY_COLORS: Record<string, string> = {
  fashion:     'bg-pink-100 text-pink-700',
  electronics: 'bg-blue-100 text-blue-700',
  food:        'bg-amber-100 text-amber-700',
  beauty:      'bg-purple-100 text-purple-700',
  services:    'bg-teal-100 text-teal-700',
  gadgets:     'bg-indigo-100 text-indigo-700',
  vehicles:    'bg-gray-200 text-gray-700',
  real_estate: 'bg-green-100 text-green-700',
  other:       'bg-gray-100 text-gray-600',
};

const AVATAR_COLORS: Record<string, string> = {
  safe:    'bg-safe-50 text-safe-700',
  caution: 'bg-caution-50 text-caution-700',
  risky:   'bg-risky-50 text-risky-700',
};

interface VendorCardProps {
  vendor: Vendor;
}

export default function VendorCard({ vendor }: VendorCardProps) {
  const navigate = useNavigate();
  const { trustScore } = vendor;
  const top3Signals = trustScore.signals.slice(0, 3);

  return (
    <div
      className={clsx(
        'card p-5 cursor-pointer transition-all duration-150 hover:border-primary-200 hover:shadow-md hover:-translate-y-0.5 group'
      )}
      onClick={() => navigate(`/vendor/${vendor.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate(`/vendor/${vendor.id}`)}
      aria-label={`View trust report for ${vendor.name}`}
    >
      {/* Top row */}
      <div className="flex items-start gap-3 mb-3">
        {/* Avatar */}
        <div className={clsx(
          'w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold font-display shrink-0',
          AVATAR_COLORS[trustScore.tier]
        )}>
          {vendor.initials}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-display font-semibold text-gray-900 text-[15px] truncate">
              {vendor.name}
            </h3>
            {vendor.bvnVerified && (
              <span className="text-[10px] bg-primary-50 text-primary-600 font-bold px-1.5 py-0.5 rounded">BVN ✓</span>
            )}
          </div>
          <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
            <span className={clsx('text-[11px] font-semibold px-2 py-0.5 rounded-full', CATEGORY_COLORS[vendor.category])}>
              {vendor.category.replace('_', ' ')}
            </span>
            {vendor.location && (
              <span className="text-xs text-gray-400 flex items-center gap-0.5">
                <MapPin size={11} /> {vendor.location}
              </span>
            )}
          </div>
          <div className="text-xs text-gray-400 mt-0.5">
            {vendor.platforms.map(p => p.handle).join(' · ')}
          </div>
        </div>

        {/* Score */}
        <div className="shrink-0 text-right">
          <ScoreDisplay score={trustScore.overall} tier={trustScore.tier} size="md" />
          <div className="text-[10px] text-gray-400 mt-0.5">/ 100</div>
          <div className="mt-1">
            <TrustBadge tier={trustScore.tier} size="sm" />
          </div>
        </div>
      </div>

      {/* Signal pills */}
      <div className="flex gap-1.5 flex-wrap mb-3">
        {top3Signals.map(s => (
          <SignalPill key={s.key} label={s.label.split(' ')[0]} tier={s.tier} />
        ))}
        {vendor.reportCount > 0 && (
          <span className="text-xs bg-risky-50 text-risky-700 px-2.5 py-1 rounded-full font-medium">
            {vendor.reportCount} report{vendor.reportCount > 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Squad verified strip */}
      {vendor.squadData?.verified && (
        <div className="text-xs text-primary-600 bg-primary-50 rounded-lg px-3 py-2 mb-3 flex items-center gap-1.5">
          <span className="font-semibold">Squad verified</span>
          <span className="text-primary-400">·</span>
          <span>{vendor.squadData.totalTransactions} payments on record</span>
        </div>
      )}

      {/* CTA */}
      <button
        className={clsx(
          'w-full py-2.5 rounded-xl text-sm font-semibold transition-colors duration-150 flex items-center justify-center gap-2',
          trustScore.tier === 'safe'
            ? 'bg-primary-50 text-primary-600 hover:bg-primary-100'
            : trustScore.tier === 'caution'
            ? 'bg-caution-50 text-caution-700 hover:bg-caution-100'
            : 'bg-risky-50 text-risky-700 hover:bg-risky-100'
        )}
        onClick={e => { e.stopPropagation(); navigate(`/vendor/${vendor.id}`); }}
      >
        View full trust report
        <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  );
}
