import { useState } from 'react';
import { CheckCircle2, ChevronRight, ChevronLeft, ShieldCheck, CreditCard, Building2 } from 'lucide-react';
import { useRegisterVendor, useConnectSquad } from '../hooks/useVendors';
import type { VendorRegistrationForm, VendorCategory } from '../types';
import clsx from 'clsx';

const STEPS = [
  { id: 1, label: 'Business info',  icon: <Building2 size={16} /> },
  { id: 2, label: 'Platforms',      icon: <ShieldCheck size={16} /> },
  { id: 3, label: 'Squad connect',  icon: <CreditCard size={16} /> },
];

const CATEGORIES: { value: VendorCategory; label: string }[] = [
  { value: 'fashion',     label: 'Fashion & Clothing' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'food',        label: 'Food & Catering' },
  { value: 'beauty',      label: 'Beauty & Personal Care' },
  { value: 'services',    label: 'Services' },
  { value: 'gadgets',     label: 'Gadgets & Tech' },
  { value: 'vehicles',    label: 'Vehicles & Auto' },
  { value: 'real_estate', label: 'Real Estate' },
  { value: 'other',       label: 'Other' },
];

const INITIAL_FORM: VendorRegistrationForm = {
  businessName: '',
  category: 'fashion',
  description: '',
  phone: '',
  email: '',
  location: '',
  platforms: {},
  squadMerchantId: '',
  agreeToTerms: false,
};

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<VendorRegistrationForm>(INITIAL_FORM);
  const [registeredId, setRegisteredId] = useState<string | null>(null);
  const [squadConnected, setSquadConnected] = useState(false);

  const registerMutation = useRegisterVendor();
  const connectMutation = useConnectSquad();

  function update<K extends keyof VendorRegistrationForm>(key: K, val: VendorRegistrationForm[K]) {
    setForm(f => ({ ...f, [key]: val }));
  }

  function updatePlatform(platform: string, val: string) {
    setForm(f => ({ ...f, platforms: { ...f.platforms, [platform]: val } }));
  }

  async function handleSubmitStep2() {
    const { vendorId } = await registerMutation.mutateAsync(form);
    setRegisteredId(vendorId);
    setStep(3);
  }

  async function handleConnectSquad() {
    if (!registeredId || !form.squadMerchantId) return;
    await connectMutation.mutateAsync({ vendorId: registeredId, merchantId: form.squadMerchantId });
    setSquadConnected(true);
  }

  const isStep1Valid = form.businessName.trim().length >= 2 && form.phone.trim().length >= 10 && form.email.includes('@');

  return (
    <div className="page-enter min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-6">
        <div className="max-w-xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 text-xs font-bold px-3 py-1.5 rounded-full mb-3 uppercase tracking-wider">
            Free Registration
          </div>
          <h1 className="text-2xl font-display font-bold text-gray-900 mb-1">Register your business</h1>
          <p className="text-sm text-gray-400">Build your trust score from day one. Connect Squad to start earning verified transactions.</p>
        </div>

        {/* Step indicator */}
        <div className="max-w-md mx-auto mt-6 flex items-center">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center flex-1 last:flex-none">
              <div className={clsx(
                'w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all font-display font-bold text-sm',
                step > s.id  ? 'bg-safe-500 text-white' :
                step === s.id ? 'bg-primary-600 text-white ring-4 ring-primary-100' :
                'bg-gray-100 text-gray-400'
              )}>
                {step > s.id ? <CheckCircle2 size={16} /> : s.id}
              </div>
              <div className="ml-2 mr-auto">
                <div className={clsx('text-xs font-semibold', step >= s.id ? 'text-gray-800' : 'text-gray-400')}>
                  {s.label}
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <div className={clsx('flex-1 h-0.5 mx-3', step > s.id ? 'bg-safe-300' : 'bg-gray-200')} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-xl mx-auto px-4 py-6 pb-16">
        {/* ── STEP 1: Business Info ── */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="card p-6">
              <h2 className="font-display font-semibold text-gray-800 text-sm uppercase tracking-wider text-primary-600 mb-4">
                Business information
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Business name <span className="text-risky-500">*</span>
                  </label>
                  <input
                    className="input"
                    value={form.businessName}
                    onChange={e => update('businessName', e.target.value)}
                    placeholder="e.g. AminaFashion NG"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category <span className="text-risky-500">*</span></label>
                  <select
                    className="input"
                    value={form.category}
                    onChange={e => update('category', e.target.value as VendorCategory)}
                  >
                    {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Business description</label>
                  <textarea
                    className="input min-h-[80px] resize-none"
                    value={form.description}
                    onChange={e => update('description', e.target.value)}
                    placeholder="What do you sell? What makes you different?"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone <span className="text-risky-500">*</span></label>
                    <input
                      className="input"
                      value={form.phone}
                      onChange={e => update('phone', e.target.value)}
                      placeholder="+234 801 234 5678"
                      type="tel"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email <span className="text-risky-500">*</span></label>
                    <input
                      className="input"
                      value={form.email}
                      onChange={e => update('email', e.target.value)}
                      placeholder="you@business.com"
                      type="email"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location</label>
                  <input
                    className="input"
                    value={form.location}
                    onChange={e => update('location', e.target.value)}
                    placeholder="e.g. Lagos Island, Lagos"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!isStep1Valid}
              className="btn-primary w-full py-3 justify-center disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Continue <ChevronRight size={16} />
            </button>
          </div>
        )}

        {/* ── STEP 2: Platforms ── */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="card p-6">
              <h2 className="font-display font-semibold text-primary-600 text-sm uppercase tracking-wider mb-1">
                Your platforms
              </h2>
              <p className="text-xs text-gray-400 mb-5">Add the handles where you sell. We'll verify and monitor them to build your trust score.</p>

              <div className="space-y-4">
                {['instagram', 'whatsapp', 'jiji', 'twitter', 'facebook'].map(platform => (
                  <div key={platform}>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5 capitalize">{platform}</label>
                    <input
                      className="input"
                      value={(form.platforms as Record<string, string>)[platform] || ''}
                      onChange={e => updatePlatform(platform, e.target.value)}
                      placeholder={
                        platform === 'whatsapp' ? '+234 801 234 5678' :
                        platform === 'jiji' ? 'Your Jiji store name' :
                        `@your${platform}handle`
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-5 border border-primary-100 bg-primary-50">
              <div className="flex items-start gap-3">
                <ShieldCheck size={20} className="text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-sm text-primary-700 mb-1">Why we need these</div>
                  <p className="text-xs text-primary-600 leading-relaxed">
                    Platform handles let us verify your account age, follower authenticity, and review patterns — all contributing to your trust score. We never post on your behalf.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="btn-ghost flex-1 justify-center border border-gray-200">
                <ChevronLeft size={16} /> Back
              </button>
              <button
                onClick={handleSubmitStep2}
                disabled={registerMutation.isPending}
                className="btn-primary flex-2 flex-1 py-3 justify-center"
              >
                {registerMutation.isPending ? 'Creating profile...' : <> Continue <ChevronRight size={16} /></>}
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 3: Squad Connect ── */}
        {step === 3 && (
          <div className="space-y-4">
            {squadConnected ? (
              <div className="card p-8 text-center">
                <div className="w-16 h-16 bg-safe-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} className="text-safe-500" />
                </div>
                <h2 className="font-display font-bold text-xl text-safe-700 mb-2">You're all set!</h2>
                <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                  Your business profile is live. Every payment you process through Squad automatically builds your trust score. Buyers can now find and verify you on VendorCheck.
                </p>
                <div className="bg-gray-50 rounded-xl p-4 text-left text-xs text-gray-500 mb-6 space-y-2">
                  <div className="flex items-center gap-2"><CheckCircle2 size={13} className="text-safe-500" /> Business profile created</div>
                  <div className="flex items-center gap-2"><CheckCircle2 size={13} className="text-safe-500" /> Squad account connected</div>
                  <div className="flex items-center gap-2"><CheckCircle2 size={13} className="text-safe-500" /> Trust score: Building (0 transactions so far)</div>
                </div>
                <a href="/" className="btn-primary w-full justify-center py-3">
                  Go to homepage
                </a>
              </div>
            ) : (
              <>
                <div className="card p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white">
                      <CreditCard size={20} />
                    </div>
                    <div>
                      <h2 className="font-display font-semibold text-gray-900">Connect Squad API</h2>
                      <p className="text-xs text-gray-400">This is what powers your trust score</p>
                    </div>
                  </div>

                  <div className="bg-primary-50 border border-primary-100 rounded-xl p-4 mb-5">
                    <p className="text-sm text-primary-700 font-semibold mb-1">Why Squad is non-optional</p>
                    <p className="text-xs text-primary-600 leading-relaxed">
                      Squad transaction history is the single most trusted signal — the hardest for scammers to fake. Every verified payment you receive improves your score and attracts more buyers.
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Squad Merchant ID
                    </label>
                    <input
                      className="input mb-2"
                      value={form.squadMerchantId || ''}
                      onChange={e => update('squadMerchantId', e.target.value)}
                      placeholder="e.g. SQ_MERCH_XXXXXXXX"
                    />
                    <p className="text-xs text-gray-400">
                      Find this in your Squad dashboard under Settings → Business → Merchant ID.{' '}
                      <a href="https://squadco.com" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:underline">
                        Don't have a Squad account? Sign up free →
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={form.agreeToTerms}
                    onChange={e => update('agreeToTerms', e.target.checked)}
                    className="mt-0.5"
                  />
                  <label htmlFor="terms" className="text-xs text-gray-500 leading-relaxed">
                    I confirm that this is my legitimate business and agree to VendorCheck's terms. I understand that scam reports will affect my score and may result in removal.
                  </label>
                </div>

                <button
                  onClick={handleConnectSquad}
                  disabled={!form.squadMerchantId || !form.agreeToTerms || connectMutation.isPending}
                  className="btn-primary w-full py-3.5 justify-center text-base disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {connectMutation.isPending ? 'Connecting Squad...' : 'Connect Squad & complete registration'}
                </button>

                <button
                  onClick={() => setSquadConnected(true)}
                  className="w-full text-sm text-gray-400 hover:text-gray-600 py-2 transition-colors"
                >
                  Skip for now (you can connect later in your dashboard)
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
