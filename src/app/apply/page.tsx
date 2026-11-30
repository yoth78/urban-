'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, MapPin, Store, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ApplyPage() {
  const [partnerType, setPartnerType] = useState<'vendor' | 'venue' | 'financial' | 'digital'>('vendor');
  const [brandName, setBrandName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('Ceramics & Pottery');
  const [instagram, setInstagram] = useState('');
  const [story, setStory] = useState('');
  const [locations, setLocations] = useState<string[]>(['Addis Ababa']);
  const [submitted, setSubmitted] = useState(false);

  const allVenues = ['Addis Ababa', 'Hawassa', 'Adama'];

  const toggleLocation = (city: string) => {
    setLocations((prev) =>
      prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city]
    );
  };

  const selectAllLocations = () => {
    if (locations.length === allVenues.length) {
      setLocations([]);
    } else {
      setLocations([...allVenues]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const categories = [
    'Ceramics & Pottery',
    'Textiles & Weaving',
    'Jewelry & Accessories',
    'Candles & Fragrance',
    'Skincare & Wellness',
    'Art & Prints',
    'Leather Goods',
    'Food & Preserves',
    'Paper & Stationery',
    'Urban Finds Merch & Packaging Supplies',
  ];

  return (
    <div className="w-full">
      {/* Intro Header */}
      <section className="bg-[#F7F3EE] pt-16 pb-12 border-b border-[#DDD5C8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="eyebrow block mb-2">BECOME A VENDOR OR PARTNER</span>
          <h1 className="text-4xl sm:text-6xl font-serif text-[#1E3A2F] mb-4">
            Share your <span className="font-script text-[#C4622D] italic lowercase text-5xl sm:text-7xl">craft</span> with the city.
          </h1>
          <p className="text-sm sm:text-base text-[#4A5D55] max-w-2xl mx-auto leading-relaxed">
            We review every application personally. Artisans, venue hosts, financial sponsors, and digital partners across Addis Ababa, Hawassa, and Adama are invited to collaborate.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="bg-[#F7F3EE] rounded-3xl border border-[#DDD5C8] p-10 sm:p-14 text-center space-y-4 animate-fade-in">
              <div className="w-20 h-20 rounded-full bg-[#ECF1EE] text-[#1E3A2F] flex items-center justify-center text-4xl mx-auto">
                🌿
              </div>
              <span className="eyebrow block">APPLICATION RECEIVED</span>
              <h2 className="font-serif text-3xl text-[#1E3A2F]">Thank you, {brandName || contactName}!</h2>
              <p className="text-sm text-[#4A5D55] max-w-md mx-auto leading-relaxed">
                We have received your <strong>{partnerType}</strong> application for{' '}
                <strong>{locations.length ? locations.join(', ') : 'Ethiopia'}</strong>. Expect to hear from our curation team at{' '}
                <strong>{email}</strong> within 5 business days.
              </p>
              <div className="pt-4">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  Back to Home <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-[#F7F3EE] rounded-3xl border border-[#DDD5C8] p-6 sm:p-10 shadow-sm space-y-6"
            >
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#1E3A2F] mb-1">Application Form</h2>
                <p className="text-xs text-[#8A9690]">All fields marked * are required.</p>
              </div>

              {/* Partnership Type */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#4A5D55] block mb-2">
                  How would you like to partner? *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                  {[
                    { id: 'vendor', label: 'Artisan Vendor', icon: '🏺' },
                    { id: 'venue', label: 'Venue Partner', icon: '🏛️' },
                    { id: 'financial', label: 'Financial Partner', icon: '💳' },
                    { id: 'digital', label: 'Digital Partner', icon: '💻' },
                  ].map((pt) => (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => setPartnerType(pt.id as any)}
                      className={`p-3 rounded-2xl border text-center transition-all ${
                        partnerType === pt.id
                          ? 'bg-[#1E3A2F] text-white border-[#1E3A2F] font-semibold shadow-sm'
                          : 'bg-white text-[#4A5D55] border-[#DDD5C8] hover:border-[#1E3A2F]'
                      }`}
                    >
                      <div className="text-xl mb-1">{pt.icon}</div>
                      <div>{pt.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Venue Locations (Multi-select + Select All) */}
              <div className="bg-white rounded-2xl border border-[#DDD5C8] p-5">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#4A5D55] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C4622D]" />
                    <span>Preferred Bazaar & Venue Locations *</span>
                  </label>
                  <button
                    type="button"
                    onClick={selectAllLocations}
                    className="text-xs font-semibold text-[#C4622D] hover:underline"
                  >
                    {locations.length === allVenues.length ? 'Deselect All' : 'Select All Cities'}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  {allVenues.map((city) => {
                    const checked = locations.includes(city);
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() => toggleLocation(city)}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${
                          checked
                            ? 'bg-[#ECF1EE] border-[#1E3A2F] text-[#1E3A2F] font-semibold'
                            : 'bg-[#F7F3EE] border-[#DDD5C8] text-[#4A5D55]'
                        }`}
                      >
                        <span>{city}</span>
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center text-[10px] ${
                            checked ? 'bg-[#1E3A2F] text-white' : 'border border-[#8A9690]'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Brand & Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold text-[#4A5D55] uppercase block mb-1">Brand / Organization Name *</label>
                  <input
                    type="text"
                    required
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="e.g. Habesha Ceramics"
                    className="w-full bg-white border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#1E3A2F]"
                  />
                </div>
                <div>
                  <label className="font-bold text-[#4A5D55] uppercase block mb-1">Contact Person *</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full name"
                    className="w-full bg-white border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#1E3A2F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold text-[#4A5D55] uppercase block mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.et"
                    className="w-full bg-white border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#1E3A2F]"
                  />
                </div>
                <div>
                  <label className="font-bold text-[#4A5D55] uppercase block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+251 91 234 5678"
                    className="w-full bg-white border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#1E3A2F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold text-[#4A5D55] uppercase block mb-1">Craft / Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-white border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#1E3A2F]"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-[#4A5D55] uppercase block mb-1">Instagram / Website</label>
                  <input
                    type="text"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    placeholder="@yourbrand"
                    className="w-full bg-white border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#1E3A2F]"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="font-bold text-[#4A5D55] uppercase block mb-1">
                  Tell us about your craft or partnership proposal *
                </label>
                <textarea
                  rows={4}
                  required
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  placeholder="Share your materials, story, production process, or how you'd like to collaborate..."
                  className="w-full bg-white border border-[#DDD5C8] rounded-xl p-3.5 outline-none focus:border-[#1E3A2F]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] py-4 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg transition-all"
              >
                Submit Application
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
