import clsx from 'clsx';
import type { TrustTier } from '../../types';

// ─── Trust Badge ──────────────────────────────────────────────────────────────

interface TrustBadgeProps {
  tier: TrustTier;
  size?: 'sm' | 'md' | 'lg';
}

export function TrustBadge({ tier, size = 'md' }: TrustBadgeProps) {
  const label = tier === 'safe' ? 'TRUSTED' : tier === 'caution' ? 'CAUTION' : 'HIGH RISK';

  return (
    <span
      className={clsx(
        'inline-flex items-center font-bold tracking-wider rounded-full',
        size === 'sm' && 'text-[10px] px-2 py-0.5',
        size === 'md' && 'text-xs px-3 py-1',
        size === 'lg' && 'text-sm px-4 py-1.5',
        tier === 'safe'    && 'bg-safe-50 text-safe-700',
        tier === 'caution' && 'bg-caution-50 text-caution-700',
        tier === 'risky'   && 'bg-risky-50 text-risky-700',
      )}
    >
      {label}
    </span>
  );
}

// ─── Score Number ─────────────────────────────────────────────────────────────

interface ScoreProps {
  score: number;
  tier: TrustTier;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showDenom?: boolean;
}

export function ScoreDisplay({ score, tier, size = 'md', showDenom = false }: ScoreProps) {
  return (
    <span
      className={clsx(
        'font-display font-bold tabular-nums leading-none',
        size === 'sm' && 'text-xl',
        size === 'md' && 'text-3xl',
        size === 'lg' && 'text-5xl',
        size === 'xl' && 'text-7xl',
        tier === 'safe'    && 'text-safe-500',
        tier === 'caution' && 'text-caution-500',
        tier === 'risky'   && 'text-risky-500',
      )}
    >
      {score}
      {showDenom && <span className="text-gray-400 font-normal" style={{ fontSize: '0.4em' }}>/100</span>}
    </span>
  );
}

// ─── Score Ring (SVG circular progress) ───────────────────────────────────────

interface ScoreRingProps {
  score: number;
  tier: TrustTier;
  size?: number;
}

const TIER_COLORS: Record<TrustTier, string> = {
  safe:    '#3B6D11',
  caution: '#854F0B',
  risky:   '#A32D2D',
};

export function ScoreRing({ score, tier, size = 120 }: ScoreRingProps) {
  const r = (size - 12) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  const cx = size / 2;

  return (
    <svg width={size} height={size} className="rotate-[-90deg]">
      <circle
        cx={cx} cy={cx} r={r}
        fill="none" stroke="#f3f4f6" strokeWidth={8}
      />
      <circle
        cx={cx} cy={cx} r={r}
        fill="none"
        stroke={TIER_COLORS[tier]}
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 1s ease-out' }}
      />
    </svg>
  );
}

// ─── Signal Pill ──────────────────────────────────────────────────────────────

interface SignalPillProps {
  label: string;
  tier: TrustTier;
}

export function SignalPill({ label, tier }: SignalPillProps) {
  return (
    <span
      className={clsx(
        'text-xs font-medium px-2.5 py-1 rounded-full',
        tier === 'safe'    && 'bg-safe-50 text-safe-700',
        tier === 'caution' && 'bg-caution-50 text-caution-700',
        tier === 'risky'   && 'bg-risky-50 text-risky-700',
      )}
    >
      {label}
    </span>
  );
}

// ─── Skeleton Loader ──────────────────────────────────────────────────────────

export function SkeletonCard() {
  return (
    <div className="card p-5 space-y-4">
      <div className="flex items-start gap-3">
        <div className="skeleton w-12 h-12 rounded-full" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-40" />
          <div className="skeleton h-3 w-28" />
        </div>
        <div className="skeleton h-10 w-16 rounded-xl" />
      </div>
      <div className="flex gap-2">
        <div className="skeleton h-6 w-20 rounded-full" />
        <div className="skeleton h-6 w-24 rounded-full" />
        <div className="skeleton h-6 w-16 rounded-full" />
      </div>
      <div className="skeleton h-10 w-full rounded-xl" />
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, subtitle, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center px-4">
      <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 mb-4">
        {icon}
      </div>
      <h3 className="font-display font-semibold text-gray-700 mb-1">{title}</h3>
      {subtitle && <p className="text-sm text-gray-400 max-w-xs">{subtitle}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
