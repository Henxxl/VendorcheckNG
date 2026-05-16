import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, RefreshCw, CreditCard, Calendar, Package,
  Image, MessageSquare, Phone, AlertTriangle, CheckCircle2,
  ExternalLink, Flag
} from 'lucide-react';
import { useVendor, useRefreshScore, useSquadPayment, useReportVendor } from '../hooks/useVendors';
import { TrustBadge, ScoreDisplay, ScoreRing, SkeletonCard } from '../components/ui/TrustBadge';
import { formatNaira, formatDate, timeAgo } from '../data/mockData';
import type { SignalScore, TrustTier } from '../types';
import clsx from 'clsx';
import { useState } from 'react';

const SIGNAL_ICONS: Record<string, React.ReactNode> = {
  squad_transactions: <CreditCard size={16} />,
  account_age:        <Calendar size={16} />,
  delivery_feedback:  <Package size={16} />,
  image_check:        <Image size={16} />,
  nlp_reviews:        <MessageSquare size={16} />,
  phone_bvn:          <Phone size={16} />,
};

const TIER_ADVICE: Record<TrustTier, { title: string; text: string; ctaLabel: string; ctaClass: string }> = {
  safe: {
    title: 'This vendor is trusted',
    text: 'Strong transaction history and consistent delivery record. You can pay with confidence via Squad.',
    ctaLabel: 'Pay securely via Squad',
    ctaClass: 'bg-primary-600 hover:bg-primary-700 text-white',
  },
  caution: {
    title: 'Proceed with caution',
    text: 'Some signals are inconsistent. Request proof of delivery or use escrow before sending full payment.',
    ctaLabel: 'Proceed carefully — request proof first',
    ctaClass: 'bg-caution-50 hover:bg-caution-100 text-caution-700 border border-caution-500',
  },
  risky: {
    title: 'High scam risk — do not pay',
    text: 'Multiple fraud signals detected. This vendor matches patterns seen in previous scam reports. Block and report immediately.',
    ctaLabel: 'Do not pay — high scam risk',
    ctaClass: 'bg-risky-50 text-risky-700 border border-risky-500 cursor-not-allowed opacity-75',
  },
};

export default function VendorDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSent, setReportSent] = useState(false);

  const { data: vendor, isLoading, error } = useVendor(id ?? '');
  const refreshMutation = useRefreshScore(id ?? '');
  const payMutation = useSquadPayment();
  const reportMutation = useReportVendor();

  if (isLoading) return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-4">
      <SkeletonCard /><SkeletonCard />
    </div>
  );

  if (error || !vendor) return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <AlertTriangle size={40} className="text-risky-500 mx-auto mb-4" />
      <h2 className="font-display font-bold text-xl text-gray-800 mb-2">Vendor not found</h2>
      <p className="text-gray-400 text-sm mb-6">This vendor may have been removed or the link is incorrect.</p>
      <button onClick={() => navigate('/search')} className="btn-outline">Back to search</button>
    </div>
  );

  const { trustScore, squadData } = vendor;
  const advice = TIER_ADVICE[trustScore.tier];

  async function handlePay() {
    if (trustScore.tier === 'risky') return;
    if (!squadData?.merchantId) return;

    const ref = `VC_${Date.now()}_${vendor!.id}`;
    payMutation.mutate({
      amount: 0,
      currency: 'NGN',
      vendorMerchantId: squadData.merchantId,
      customerEmail: '',
      customerName: '',
      reference: ref,
      callbackUrl: `${window.location.origin}/payment/callback`,
      metadata: {
        vendorCheckId: vendor!.id,
        vendorName: vendor!.name,
        trustScore: trustScore.overall,
        trustTier: trustScore.tier,
      },
    });
  }

  async function handleReport() {
    if (!reportReason || !id) return;
    await reportMutation.mutateAsync({ vendorId: id, reason: reportReason, details: reportDetails });
    setReportSent(true);
    setTimeout(() => setReportOpen(false), 2000);
  }

  return (
    <div className="page-enter max-w-2xl mx-auto px-4 py-6 pb-16">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors"
      >
        <ArrowLeft size={16} /> Back to search
      </button>

      {/* Header */}
      <div className="card p-6 mb-4">
        <div className="flex items-start gap-4 mb-5">
          <div className={clsx(
            'w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold font-display shrink-0',
            trustScore.tier === 'safe' && 'bg-safe-50 text-safe-700',
            trustScore.tier === 'caution' && 'bg-caution-50 text-caution-700',
            trustScore.tier === 'risky' && 'bg-risky-50 text-risky-700',
          )}>
            {vendor.initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display font-bold text-xl text-gray-900">{vendor.name}</h1>
              {vendor.bvnVerified && (
                <span className="text-xs bg-primary-50 text-primary-600 font-bold px-2 py-0.5 rounded">BVN ✓</span>
              )}
            </div>
            <div className="text-sm text-gray-400 mt-0.5">
              {vendor.platforms.map(p => p.handle).join(' · ')}
            </div>
            {vendor.location && (
              <div className="text-xs text-gray-400 mt-0.5">{vendor.location}</div>
            )}
          </div>
          <button
            onClick={() => refreshMutation.mutate()}
            disabled={refreshMutation.isPending}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
            title="Refresh score"
          >
            <RefreshCw size={16} className={refreshMutation.isPending ? 'animate-spin' : ''} />
          </button>
        </div>

        {/* Score + ring */}
        <div className="flex items-center gap-5 bg-gray-50 rounded-2xl p-4 mb-5">
          <div className="relative">
            <ScoreRing score={trustScore.overall} tier={trustScore.tier} size={100} />
            <div className="absolute inset-0 flex items-center justify-center rotate-90">
              <ScoreDisplay score={trustScore.overall} tier={trustScore.tier} size="md" />
            </div>
          </div>
          <div className="flex-1">
            <TrustBadge tier={trustScore.tier} size="md" />
            <h2 className={clsx(
              'font-display font-bold text-base mt-2',
              trustScore.tier === 'safe' && 'text-safe-700',
              trustScore.tier === 'caution' && 'text-caution-700',
              trustScore.tier === 'risky' && 'text-risky-700',
            )}>
              {advice.title}
            </h2>
            <p className="text-sm text-gray-500 mt-1 leading-relaxed">{advice.text}</p>
            <div className="text-xs text-gray-400 mt-2">
              Updated {timeAgo(trustScore.lastUpdated)} · {trustScore.verifiedTransactions} verified transactions
            </div>
          </div>
        </div>

        {/* Signal breakdown */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Trust signals breakdown</h3>
          {trustScore.signals.map(signal => (
            <SignalRow key={signal.key} signal={signal} />
          ))}
        </div>
      </div>

      {/* Squad payment section */}
      {squadData && (
        <div className="card p-5 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <CreditCard size={16} className="text-primary-600" />
            <h3 className="font-display font-semibold text-sm text-gray-800">Squad API payment data</h3>
            {squadData.verified && (
              <span className="ml-auto flex items-center gap-1 text-xs text-safe-700 bg-safe-50 px-2 py-0.5 rounded-full font-semibold">
                <CheckCircle2 size={11} /> Verified
              </span>
            )}
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { label: 'Transactions', value: squadData.totalTransactions.toString() },
              { label: 'Total volume', value: formatNaira(squadData.totalVolume) },
              { label: 'Success rate', value: `${squadData.successRate}%` },
            ].map(s => (
              <div key={s.label} className="bg-gray-50 rounded-xl p-3 text-center">
                <div className="font-display font-bold text-lg text-gray-900">{s.value}</div>
                <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="text-xs text-gray-400 bg-primary-50 rounded-lg px-3 py-2 border border-primary-100">
            Squad account linked since {formatDate(squadData.linkedSince)} · Merchant ID: {squadData.merchantId}
          </div>
        </div>
      )}

      {/* Pay button */}
      <div className="card p-5 mb-4">
        <button
          onClick={handlePay}
          disabled={trustScore.tier === 'risky' || payMutation.isPending}
          className={clsx('w-full py-3.5 rounded-xl font-display font-semibold transition-all flex items-center justify-center gap-2', advice.ctaClass)}
        >
          {payMutation.isPending ? (
            <><RefreshCw size={16} className="animate-spin" /> Initiating payment...</>
          ) : (
            <><CreditCard size={16} /> {advice.ctaLabel}</>
          )}
        </button>
        {trustScore.tier !== 'risky' && (
          <p className="text-xs text-center text-gray-400 mt-2">
            Payments processed securely through Squad API
          </p>
        )}
      </div>

      {/* Platforms */}
      <div className="card p-5 mb-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Platforms</h3>
        <div className="space-y-2">
          {vendor.platforms.map(p => (
            <div key={p.name + p.handle} className="flex items-center gap-3 text-sm">
              <span className="capitalize font-medium text-gray-700 w-24">{p.name}</span>
              <span className="text-gray-500">{p.handle}</span>
              {p.verified && <span className="ml-auto text-xs text-safe-600 font-semibold">✓ Verified</span>}
              {p.url && (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="ml-auto text-primary-500 hover:text-primary-700">
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Report */}
      <div className="text-center">
        <button
          onClick={() => setReportOpen(!reportOpen)}
          className="text-xs text-gray-400 hover:text-risky-500 transition-colors flex items-center gap-1.5 mx-auto"
        >
          <Flag size={12} /> Report this vendor
        </button>
      </div>

      {reportOpen && (
        <div className="card p-5 mt-4">
          {reportSent ? (
            <div className="text-center py-4">
              <CheckCircle2 size={32} className="text-safe-500 mx-auto mb-2" />
              <div className="font-semibold text-safe-700">Report submitted. Thank you.</div>
            </div>
          ) : (
            <>
              <h3 className="font-display font-semibold text-sm text-gray-800 mb-3">Report this vendor</h3>
              <select
                value={reportReason}
                onChange={e => setReportReason(e.target.value)}
                className="input mb-3"
              >
                <option value="">Select reason...</option>
                <option value="scam">I was scammed — never received item</option>
                <option value="fake_products">Products are fake or counterfeit</option>
                <option value="wrong_item">Received completely wrong item</option>
                <option value="no_response">Vendor stopped responding after payment</option>
                <option value="other">Other</option>
              </select>
              <textarea
                value={reportDetails}
                onChange={e => setReportDetails(e.target.value)}
                placeholder="Describe what happened (optional but helpful)..."
                className="input min-h-[80px] mb-3"
              />
              <button
                onClick={handleReport}
                disabled={!reportReason || reportMutation.isPending}
                className="w-full py-2.5 bg-risky-50 text-risky-700 border border-risky-200 rounded-xl font-semibold text-sm hover:bg-risky-100 transition-colors disabled:opacity-50"
              >
                {reportMutation.isPending ? 'Submitting...' : 'Submit report'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function SignalRow({ signal }: { signal: SignalScore }) {
  return (
    <div className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0">
      <div className={clsx(
        'w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5',
        signal.tier === 'safe'    && 'bg-safe-50 text-safe-600',
        signal.tier === 'caution' && 'bg-caution-50 text-caution-600',
        signal.tier === 'risky'   && 'bg-risky-50 text-risky-600',
      )}>
        {SIGNAL_ICONS[signal.key]}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-800">{signal.label}</span>
          <span className="text-xs text-gray-400 ml-auto shrink-0">weight {signal.weight}%</span>
        </div>
        <p className="text-xs text-gray-500 mt-0.5">{signal.description}</p>
        {signal.detail && (
          <p className="text-xs text-primary-500 mt-0.5">{signal.detail}</p>
        )}
      </div>
      <div className={clsx(
        'font-display font-bold text-sm shrink-0 ml-2',
        signal.tier === 'safe'    && 'text-safe-500',
        signal.tier === 'caution' && 'text-caution-500',
        signal.tier === 'risky'   && 'text-risky-500',
      )}>
        {signal.score}
      </div>
    </div>
  );
}
