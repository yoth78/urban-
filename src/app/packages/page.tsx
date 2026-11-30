'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SEASONAL_PACKAGES } from '@/data/mockData';
import GiftInspirationSection from '@/components/GiftInspirationSection';
import { Gift, Sparkles, ArrowRight, Check, X, ShieldCheck, Heart } from 'lucide-react';

export default function SeasonalPackagesPage() {
  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<'packages' | 'builder'>('packages');

  // Order dialog modal for ready-made package
  const [orderingPackage, setOrderingPackage] = useState<any | null>(null);
  const [orderSubmitted, setOrderSubmitted] = useState<boolean>(false);
  const [pkgCustomerName, setPkgCustomerName] = useState<string>('');
  const [pkgCustomerEmail, setPkgCustomerEmail] = useState<string>('');
  const [pkgCustomerPhone, setPkgCustomerPhone] = useState<string>('');
  const [pkgNotes, setPkgNotes] = useState<string>('');

  const occasions = ['All', 'Fasika', 'General', 'Valentine’s', 'Corporate', 'Birthday'];

  const filteredPackages = selectedOccasion === 'All'
    ? SEASONAL_PACKAGES
    : SEASONAL_PACKAGES.filter((p) => p.occasion === selectedOccasion);

  const handlePackageOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSubmitted(true);
    setTimeout(() => {
      setOrderSubmitted(false);
      setOrderingPackage(null);
      setPkgCustomerName('');
      setPkgCustomerEmail('');
      setPkgCustomerPhone('');
      setPkgNotes('');
    }, 2500);
  };

  return (
    <div className="w-full">
      
      {/* Intro Header */}
      <section className="bg-[#F7F3EE] pt-14 pb-12 border-b border-[#DDD5C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="eyebrow block mb-2">SEASONAL PACKAGES</span>
          <h1 className="text-4xl sm:text-6xl font-serif text-[#1E3A2F] mb-4">
            Gifting, <span className="font-script text-[#C4622D] italic lowercase text-5xl sm:text-7xl">thoughtfully</span> curated.
          </h1>
          <p className="text-sm sm:text-base text-[#4A5D55] max-w-2xl leading-relaxed mb-8">
            Limited-edition bundles for Fasika, Gena, Valentine&apos;s, and corporate gifting — or design your own bespoke box from our community of local makers.
          </p>

          {/* Tab Switcher */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('packages')}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shadow-sm ${
                activeTab === 'packages'
                  ? 'bg-[#1E3A2F] text-[#F7F3EE]'
                  : 'bg-white text-[#4A5D55] border border-[#DDD5C8] hover:border-[#1E3A2F]'
              }`}
            >
              Ready-Made Bundles
            </button>
            <a
              href="#build-your-own-box"
              onClick={() => setActiveTab('builder')}
              className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shadow-sm ${
                activeTab === 'builder'
                  ? 'bg-[#C4622D] text-white'
                  : 'bg-[#C4622D]/10 text-[#C4622D] border border-[#C4622D]/30 hover:bg-[#C4622D] hover:text-white'
              }`}
            >
              <Gift className="w-3.5 h-3.5" />
              <span>Build Your Own Gift Box (Custom)</span>
              <Sparkles className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ================= DEDICATED FEATURE: BUILD YOUR OWN GIFT BOX ================= */}
      <section id="build-your-own-box" className="py-20 bg-[#1E3A2F] text-[#F7F3EE] relative overflow-hidden">
        {/* Subtle patterned overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F8D580_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="eyebrow text-[#F8D580] tracking-[0.2em] mb-2 block">
              DEDICATED FEATURE WITHIN SEASONAL PACKAGES
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif text-[#F7F3EE] mb-4">
              Build Your Own <span className="font-script text-[#F8D580] italic lowercase text-4xl sm:text-6xl">Gift Box</span>
            </h2>
            <p className="text-sm sm:text-base text-[#F7F3EE]/80 leading-relaxed">
              Create a personalized gift tailored to any budget. Choose from single-origin coffees, handwoven cotton textiles, organic Entoto skincare, and ceramics.
            </p>
          </div>

          {/* Interactive Feature Showcase Card */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-10 shadow-2xl max-w-5xl mx-auto mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              
              {/* Left explanation */}
              <div className="space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#F8D580]">
                  How The Gift Builder Works
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white">
                  Handpick each item with live budget tracking
                </h3>

                <ul className="space-y-3 text-xs sm:text-sm text-[#F7F3EE]/80">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#C4622D] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      1
                    </span>
                    <span><strong>Start with a Recipient:</strong> Tailor gift picks for Her, Him, Baby, Partner, Colleague, or Friends.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#C4622D] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      2
                    </span>
                    <span><strong>Set Your Budget:</strong> Under 500 ETB, 1,000 ETB, 2,000 ETB, 5,000 ETB, or your own custom number.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#C4622D] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      3
                    </span>
                    <span><strong>Add Handcrafted Products:</strong> Progress bar tracks budget remaining in real-time.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#C4622D] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      4
                    </span>
                    <span><strong>Personalize & Request:</strong> Complimentary gift wrapping, handwritten letterpress note, and local Addis delivery.</span>
                  </li>
                </ul>

                <div className="pt-2">
                  <Link
                    href="/gift-builder"
                    className="inline-flex items-center gap-2 bg-[#C4622D] hover:bg-[#A3501E] text-white px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg transition-all"
                  >
                    <span>Launch Custom Gift Builder</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Quick Launcher Widget */}
              <div className="bg-white text-[#1E3A2F] rounded-2xl p-6 shadow-xl">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C4622D] block mb-1">
                  Interactive Quick Launcher
                </span>
                <h4 className="font-serif text-xl font-bold mb-4">Start Your Gift Box</h4>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#8A9690] block mb-1">
                      Who is this gift for?
                    </label>
                    <select
                      id="quick-recipient"
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-3 py-2 text-xs outline-none font-medium"
                      defaultValue="For Her"
                    >
                      <option value="For Her">🎁 For Her</option>
                      <option value="For Him">🎁 For Him</option>
                      <option value="For a Baby">👶 For a Baby</option>
                      <option value="For My Partner">❤️ For My Partner</option>
                      <option value="For Family">👨‍👩‍👧 For Family</option>
                      <option value="For a Colleague">👩‍💼 For a Colleague</option>
                      <option value="Corporate Gifts">🏢 Corporate Gifts</option>
                      <option value="For a Friend">🎉 For a Friend</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#8A9690] block mb-1">
                      Target Budget
                    </label>
                    <select
                      id="quick-budget"
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-3 py-2 text-xs outline-none font-medium"
                      defaultValue="2000"
                    >
                      <option value="500">Under 500 ETB</option>
                      <option value="1000">500 – 1,000 ETB</option>
                      <option value="2000">1,000 – 2,000 ETB (Popular)</option>
                      <option value="5000">2,000 – 5,000 ETB</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const recEl = document.getElementById('quick-recipient') as HTMLSelectElement;
                      const budEl = document.getElementById('quick-budget') as HTMLSelectElement;
                      window.location.href = `/gift-builder?recipient=${encodeURIComponent(recEl?.value || '')}&budget=${budEl?.value || '2000'}`;
                    }}
                    className="w-full bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <span>Start Building Box</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ================= GIFT INSPIRATION SECTION ================= */}
      <GiftInspirationSection
        title="Gift Inspiration Collections"
        subtitle="Explore pre-assembled artisan boxes curated by theme, recipient, and price point. Click any collection to load its contents into your custom gift box."
      />

      {/* ================= READY-MADE SEASONAL PACKAGES ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow block mb-1">PRE-ASSEMBLED SETS</span>
              <h2 className="text-3xl font-serif text-[#1E3A2F]">Curated Ready-to-Ship Bundles</h2>
              <p className="text-xs sm:text-sm text-[#4A5D55] mt-1">
                Handcrafted bundles assembled for Ethiopian festivals, holidays, and celebrations.
              </p>
            </div>

            {/* Occasion filter chips */}
            <div className="flex flex-wrap gap-2 text-xs">
              {occasions.map((occ) => (
                <button
                  key={occ}
                  type="button"
                  onClick={() => setSelectedOccasion(occ)}
                  className={`px-3.5 py-1.5 rounded-full font-medium transition-all ${
                    selectedOccasion === occ
                      ? 'bg-[#1E3A2F] text-white shadow-sm'
                      : 'bg-[#F7F3EE] text-[#4A5D55] hover:bg-[#EDE8E0]'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-[#F7F3EE] rounded-3xl border border-[#DDD5C8] overflow-hidden flex flex-col justify-between group hover:shadow-xl transition-all duration-300"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDE8E0]">
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#1E3A2F]/90 backdrop-blur-sm text-[#F7F3EE] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {pkg.occasion}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-2xl text-[#1E3A2F] mb-2">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-[#8A9690] leading-relaxed mb-5">
                      {pkg.description}
                    </p>

                    {/* Includes list */}
                    <div className="space-y-1.5 text-xs text-[#4A5D55] pt-4 border-t border-[#DDD5C8]/60">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#C4622D] mb-2">
                        Includes:
                      </div>
                      {pkg.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between">
                          <span>{item.name}</span>
                          <span className="text-[#8A9690]">{item.price} ETB</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-4 border-t border-[#DDD5C8] flex items-center justify-between bg-white">
                  <div className="font-serif font-bold text-2xl text-[#1E3A2F]">
                    {pkg.price.toLocaleString()} ETB
                  </div>
                  <button
                    type="button"
                    onClick={() => setOrderingPackage(pkg)}
                    className="bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all shadow-sm"
                  >
                    Order Bundle
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Order Package Dialog Modal */}
      {orderingPackage && (
        <div className="fixed inset-0 z-50 bg-[#1E3A2F]/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative animate-slide-up">
            <button
              type="button"
              onClick={() => setOrderingPackage(null)}
              className="absolute top-4 right-4 text-[#8A9690] hover:text-[#1E3A2F] p-1.5"
            >
              <X className="w-5 h-5" />
            </button>

            {orderSubmitted ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-16 h-16 rounded-full bg-[#ECF1EE] text-[#1E3A2F] flex items-center justify-center text-3xl mx-auto mb-4">
                  ✓
                </div>
                <h3 className="font-serif text-2xl text-[#1E3A2F]">Order Request Received!</h3>
                <p className="text-xs text-[#4A5D55]">
                  We will contact you within 24 hours to confirm your seasonal bundle delivery details.
                </p>
              </div>
            ) : (
              <div>
                <h3 className="font-serif text-2xl text-[#1E3A2F] mb-1">{orderingPackage.name}</h3>
                <div className="font-serif text-lg font-bold text-[#C4622D] mb-4">
                  {orderingPackage.price.toLocaleString()} ETB
                </div>

                <form onSubmit={handlePackageOrder} className="space-y-3 text-xs">
                  <div>
                    <label className="font-bold text-[#4A5D55] uppercase block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={pkgCustomerName}
                      onChange={(e) => setPkgCustomerName(e.target.value)}
                      placeholder="e.g. Dawit Tadesse"
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-3.5 py-2 outline-none focus:border-[#1E3A2F]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[#4A5D55] uppercase block mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={pkgCustomerEmail}
                      onChange={(e) => setPkgCustomerEmail(e.target.value)}
                      placeholder="e.g. dawit@example.com"
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-3.5 py-2 outline-none focus:border-[#1E3A2F]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[#4A5D55] uppercase block mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={pkgCustomerPhone}
                      onChange={(e) => setPkgCustomerPhone(e.target.value)}
                      placeholder="+251 91 123 4567"
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-3.5 py-2 outline-none focus:border-[#1E3A2F]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[#4A5D55] uppercase block mb-1">Delivery Address & Notes</label>
                    <textarea
                      rows={2}
                      value={pkgNotes}
                      onChange={(e) => setPkgNotes(e.target.value)}
                      placeholder="Delivery address in Addis, preferred date, etc..."
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-3.5 py-2 outline-none focus:border-[#1E3A2F]"
                    />
                  </div>

                  <div className="pt-2 flex gap-3">
                    <button
                      type="submit"
                      className="flex-1 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] py-3 rounded-full font-semibold uppercase tracking-wider text-xs transition-all shadow-md"
                    >
                      Send Order Request
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderingPackage(null)}
                      className="px-4 py-3 rounded-full text-xs font-semibold text-[#8A9690] hover:text-[#1E3A2F]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
