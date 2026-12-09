'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BAZAARS, Bazaar } from '@/data/mockData';
import { ACTIVE_CITIES, UPCOMING_CITIES } from '@/data/cities';
import BazaarGallery from '@/components/BazaarGallery';
import { Calendar, MapPin, Store, Sparkles, X, CheckCircle2, ArrowRight } from 'lucide-react';

export default function BazaarsPage() {
  const [cityFilter, setCityFilter] = useState<string>('All');
  const [rsvpBazaar, setRsvpBazaar] = useState<Bazaar | null>(null);
  const [rsvpSent, setRsvpSent] = useState<boolean>(false);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');

  const cities = ['All', ...ACTIVE_CITIES];

  const filteredUpcoming = BAZAARS.filter(
    (b) => b.status === 'upcoming' && (cityFilter === 'All' || b.city === cityFilter)
  );
  const pastBazaars = BAZAARS.filter(
    (b) => b.status === 'past' && (cityFilter === 'All' || b.city === cityFilter)
  );

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRsvpSent(true);
    setTimeout(() => {
      setRsvpSent(false);
      setRsvpBazaar(null);
      setGuestName('');
      setGuestEmail('');
    }, 2200);
  };

  return (
    <div className="w-full">
      {/* Intro Header */}
      <section className="bg-[#F7F3EE] pt-16 pb-12 border-b border-[#DDD5C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="eyebrow block mb-2">BAZAARS</span>
          <h1 className="text-4xl sm:text-6xl font-serif text-[#1E3A2F] mb-4">
            Markets that feel like <span className="font-script text-[#C4622D] italic lowercase text-5xl sm:text-7xl">a gathering.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#4A5D55] max-w-2xl leading-relaxed mb-8">
            Each Urban Finds bazaar is a curated cultural moment — independent makers, live craft demos, acoustic music, and community across Addis Ababa, Hawassa and Adama — with Bishoftu, Arbaminch, Dire Dawa, Jijiga, Harar, Mekele and Bahir Dar coming soon.
          </p>

          {/* City Filters */}
          <div className="flex flex-wrap gap-2">
            {cities.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setCityFilter(city)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  cityFilter === city
                    ? 'bg-[#1E3A2F] text-[#F7F3EE] shadow-sm'
                    : 'bg-white text-[#4A5D55] border border-[#DDD5C8] hover:border-[#1E3A2F]'
                }`}
              >
                {city === 'All' ? 'All Cities' : city}
              </button>
            ))}
          </div>

          {/* Launching soon */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#8A9690] mr-1">
              Coming soon
            </span>
            {UPCOMING_CITIES.map((city) => (
              <span
                key={city}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#F6EDE5] text-[#C4622D] border border-dashed border-[#C4622D]/40"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Bazaars */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="eyebrow block mb-1">COMING UP</span>
            <h2 className="text-3xl font-serif text-[#1E3A2F]">What&apos;s Next</h2>
          </div>

          {filteredUpcoming.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredUpcoming.map((bazaar) => (
                <div
                  key={bazaar.id}
                  className="bg-[#F7F3EE] rounded-3xl border border-[#DDD5C8] overflow-hidden flex flex-col justify-between group hover:shadow-xl transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1E3A2F]">
                      <img
                        src={bazaar.image}
                        alt={bazaar.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-[#1E3A2F]/90 backdrop-blur-sm text-[#F8D580] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                        Upcoming &middot; {bazaar.city}
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="font-serif text-2xl text-[#1E3A2F] mb-2">{bazaar.name}</h3>
                      <p className="text-xs text-[#4A5D55] leading-relaxed mb-5">{bazaar.description}</p>

                      <div className="space-y-2 text-xs text-[#4A5D55] pt-4 border-t border-[#DDD5C8]/60">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#C4622D]" />
                          <span>
                            {new Date(bazaar.date).toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#C4622D]" />
                          <span>{bazaar.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Store className="w-4 h-4 text-[#C4622D]" />
                          <span>{bazaar.vendorCount} Participating Makers</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-4 border-t border-[#DDD5C8] bg-white flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setRsvpBazaar(bazaar)}
                      className="flex-1 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] py-2.5 px-4 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
                    >
                      RSVP / Get Reminder
                    </button>
                    <Link
                      href="/apply"
                      className="text-xs font-semibold text-[#C4622D] hover:underline px-2"
                    >
                      Apply as Vendor
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#F7F3EE] rounded-3xl p-12 text-center border border-[#DDD5C8]">
              <div className="text-3xl mb-2">🛍️</div>
              <h3 className="font-serif text-2xl text-[#1E3A2F]">No upcoming bazaars in {cityFilter} yet</h3>
              <p className="text-xs text-[#8A9690] mt-1">Select &ldquo;All Cities&rdquo; to view our full regional calendar.</p>
            </div>
          )}
        </div>
      </section>

      {/* Photo Gallery from real bazaars */}
      <section className="py-16 bg-white border-t border-[#DDD5C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="eyebrow block mb-1">IN PICTURES</span>
            <h2 className="text-3xl font-serif text-[#1E3A2F] mb-2">Moments from our bazaars</h2>
            <p className="text-sm text-[#4A5D55] leading-relaxed">
              Makers, neighbours and first-time visitors: leatherwork, handwoven textiles, natural oils, carved wood
              and plenty of conversation. Tap any photo to view it full size.
            </p>
          </div>
          <BazaarGallery />
        </div>
      </section>

      {/* Past Bazaars Archive */}
      <section className="py-16 bg-[#F7F3EE] border-t border-[#DDD5C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="eyebrow block mb-1">ARCHIVE</span>
            <h2 className="text-3xl font-serif text-[#1E3A2F]">Past Bazaars</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastBazaars.map((bazaar) => (
              <div
                key={bazaar.id}
                className="bg-white rounded-2xl border border-[#DDD5C8] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <h4 className="font-serif text-xl text-[#1E3A2F]">{bazaar.name}</h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#EDE8E0] text-[#8A9690] px-2.5 py-1 rounded-full shrink-0">
                      Past
                    </span>
                  </div>
                  <p className="text-xs text-[#4A5D55] leading-relaxed mb-4">{bazaar.description}</p>
                </div>
                <div className="space-y-1.5 text-xs text-[#8A9690] pt-3 border-t border-[#DDD5C8]/60">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{new Date(bazaar.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{bazaar.location} &middot; {bazaar.city}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Store className="w-3.5 h-3.5" />
                    <span>{bazaar.vendorCount} Makers</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RSVP Modal */}
      {rsvpBazaar && (
        <div className="fixed inset-0 z-50 bg-[#1E3A2F]/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative animate-slide-up">
            <button
              type="button"
              onClick={() => setRsvpBazaar(null)}
              className="absolute top-4 right-4 text-[#8A9690] hover:text-[#1E3A2F] p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {rsvpSent ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#2D5040] mx-auto" />
                <h3 className="font-serif text-2xl text-[#1E3A2F]">You&apos;re on the list!</h3>
                <p className="text-xs text-[#4A5D55]">
                  We&apos;ll send the vendor map and schedule for <strong>{rsvpBazaar.name}</strong> to {guestEmail}.
                </p>
              </div>
            ) : (
              <div>
                <span className="eyebrow block mb-1">BAZAAR RSVP</span>
                <h3 className="font-serif text-2xl text-[#1E3A2F] mb-1">{rsvpBazaar.name}</h3>
                <p className="text-xs text-[#8A9690] mb-5">
                  {rsvpBazaar.location} &middot; {new Date(rsvpBazaar.date).toLocaleDateString()}
                </p>
                <form onSubmit={handleRsvpSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="font-bold text-[#4A5D55] uppercase block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Meron Abebe"
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#1E3A2F]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[#4A5D55] uppercase block mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="e.g. meron@example.com"
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#1E3A2F]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] py-3 rounded-full font-semibold uppercase tracking-wider transition-all"
                  >
                    Confirm Free RSVP
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
