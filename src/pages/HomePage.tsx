import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, ShieldCheck, CheckCircle2, Users, Zap } from 'lucide-react';
import { usePlatformStats, useActivityFeed } from '../hooks/useVendors';
import { formatNaira, timeAgo } from '../data/mockData';
import type { TrustTier } from '../types';
import clsx from 'clsx';

const SIGNAL_LIST = [
  { icon: '💳', label: 'Squad transaction history', desc: 'Verified payments — hardest signal to fake', weight: '25%' },
  { icon: '📅', label: 'Account age',               desc: 'How long the vendor has been active',       weight: '15%' },
  { icon: '📦', label: 'Delivery feedback',         desc: 'Complaint & dispute rates from real buyers', weight: '20%' },
  { icon: '🖼️', label: 'Product image check',       desc: 'AI detects stolen photos from other sites', weight: '20%' },
  { icon: '💬', label: 'NLP review analysis',       desc: 'Authenticity & sentiment of reviews',        weight: '10%' },
  { icon: '📱', label: 'Phone & BVN verification',  desc: 'Identity cross-check against fraud registry',weight: '10%' },
];

const TIER_DOT: Record<TrustTier | 'info', string> = {
  safe:    'bg-safe-500',
  caution: 'bg-caution-500',
  risky:   'bg-risky-500',
  info:    'bg-primary-400',
};

export default function HomePage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { data: stats } = usePlatformStats();
  const { data: activity } = useActivityFeed();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <div className="page-enter">
      {/* ── HERO ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">

          <div className="flex-1 max-w-xl">
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="pulse-dot w-2 h-2 bg-primary-500 rounded-full inline-block" />
              Built for Nigeria · Powered by Squad API
            </div>

            <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 leading-tight mb-5">
              Know who you're paying{' '}
              <span className="text-primary-600">before</span>{' '}
              you send that transfer
            </h1>

            <p className="text-lg text-gray-500 mb-8 leading-relaxed">
              VendorCheck scores every vendor on Instagram, WhatsApp, and Jiji using real transaction data, delivery history, and AI-powered signals — so you never get scammed again.
            </p>

            <form onSubmit={handleSearch} className="flex gap-2 mb-8">
              <div className="flex-1 flex items-center gap-3 bg-white border-2 border-gray-200 focus-within:border-primary-500 rounded-xl px-4 transition-colors shadow-sm">
                <Search size={18} className="text-gray-400 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search vendor name, @handle, or phone..."
                  className="flex-1 py-3 text-sm outline-none bg-transparent placeholder:text-gray-400"
                />
              </div>
              <button type="submit" className="btn-primary px-6">
                Check Now
              </button>
            </form>

            {/* Live stats */}
            {stats && (
              <div className="flex items-center gap-6 flex-wrap">
                <div>
                  <div className="font-display font-bold text-2xl text-primary-600">
                    {stats.vendorsVerifiedToday.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-400">Vendors verified today</div>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div>
                  <div className="font-display font-bold text-2xl text-primary-600">
                    {formatNaira(stats.fraudPrevented)}
                  </div>
                  <div className="text-xs text-gray-400">Fraud prevented this week</div>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div>
                  <div className="font-display font-bold text-2xl text-risky-500">
                    {stats.scamAlertsIssued}
                  </div>
                  <div className="text-xs text-gray-400">Scam alerts issued</div>
                </div>
              </div>
            )}
          </div>

          {/* Floating cards visual */}
          <div className="hidden md:flex flex-col gap-4 w-72">
            <div className="card p-4 border-l-4 border-safe-500">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-safe-50 text-safe-700 flex items-center justify-center font-bold text-sm font-display">AF</div>
                <div>
                  <div className="font-semibold text-sm">AminaFashion NG</div>
                  <div className="text-xs text-gray-400">@aminafashion_ng</div>
                </div>
                <div className="ml-auto text-right">
                  <div className="font-display font-bold text-2xl text-safe-500">87</div>
                  <div className="text-[10px] text-gray-400">/100</div>
                </div>
              </div>
              <span className="badge-safe">TRUSTED</span>
            </div>

            <div className="card p-4 border-l-4 border-risky-500">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-risky-50 text-risky-700 flex items-center justify-center font-bold text-sm font-display">QD</div>
                <div>
                  <div className="font-semibold text-sm">QuickDelivery Lagos</div>
                  <div className="text-xs text-gray-400">@quickdlv_lagos</div>
                </div>
                <div className="ml-auto text-right">
                  <div className="font-display font-bold text-2xl text-risky-500">19</div>
                  <div className="text-[10px] text-gray-400">/100</div>
                </div>
              </div>
              <span className="badge-risky">HIGH RISK</span>
            </div>

            <div className="card p-4">
              <div className="text-xs text-gray-400 mb-1">Squad API · Live transaction</div>
              <div className="font-semibold text-gray-800">₦45,000 payment verified</div>
              <div className="text-xs text-safe-500 mt-1 flex items-center gap-1">
                <CheckCircle2 size={12} /> Trust score updated
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">How it works</div>
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-10">3 steps to know if a vendor is real</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: <Search size={28} />, step: '01', title: 'Search the vendor', desc: 'Enter any handle, business name, or phone number. We scan Instagram, WhatsApp, and Jiji instantly.' },
              { icon: <Zap size={28} />, step: '02', title: 'AI scores the trust', desc: 'Our engine analyses 6 signals weighted by importance — transaction history, image authenticity, sentiment, and more.' },
              { icon: <ShieldCheck size={28} />, step: '03', title: 'Pay with confidence', desc: 'See a clear 0–100 score. Trusted vendors get a Squad-verified payment flow. Risky ones get blocked.' },
            ].map(s => (
              <div key={s.step} className="card p-6">
                <div className="font-display font-black text-5xl text-primary-100 leading-none mb-4">{s.step}</div>
                <div className="text-primary-600 mb-3">{s.icon}</div>
                <h3 className="font-display font-semibold text-gray-900 text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SIGNALS ── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">Trust signals</div>
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-10">6 things we check on every vendor</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SIGNAL_LIST.map(sig => (
              <div key={sig.label} className="border border-gray-100 rounded-2xl p-5 hover:border-primary-200 hover:shadow-sm transition-all">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-2xl">{sig.icon}</span>
                  <span className="text-xs font-bold bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full">{sig.weight}</span>
                </div>
                <h4 className="font-display font-semibold text-sm text-gray-900 mb-1">{sig.label}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{sig.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIVE FEED ── */}
      {activity && activity.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-1">Live activity</div>
                <h2 className="text-2xl font-display font-bold text-gray-900">What's happening right now</h2>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="pulse-dot w-2 h-2 bg-safe-500 rounded-full inline-block" />
                Live
              </div>
            </div>
            <div className="card divide-y divide-gray-50">
              {activity.slice(0, 6).map(item => (
                <div key={item.id} className="flex items-center gap-3 px-5 py-3.5">
                  <span className={clsx('w-2 h-2 rounded-full shrink-0', TIER_DOT[item.type])} />
                  <span className="flex-1 text-sm text-gray-700">{item.message}</span>
                  <span className="text-xs text-gray-400 shrink-0">{timeAgo(item.timestamp)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <Users size={40} className="text-primary-200 mx-auto mb-4" />
          <h2 className="text-3xl font-display font-bold text-white mb-4">Are you a vendor? Get verified free.</h2>
          <p className="text-primary-100 mb-8 leading-relaxed">
            Build your trust score from day one. Verified vendors get more buyers, faster payments, and a Squad-powered payment badge on their profile.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/register" className="bg-white text-primary-600 font-display font-bold px-8 py-3 rounded-xl hover:bg-primary-50 transition-colors inline-flex items-center gap-2">
              Register Your Business
            </Link>
            <Link to="/search" className="border-2 border-white/50 text-white font-display font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors inline-flex items-center gap-2">
              Check a Vendor First
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
