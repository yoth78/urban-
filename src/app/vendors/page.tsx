'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { VENDORS, PRODUCTS, Vendor } from '@/data/mockData';
import {
  MapPin,
  AtSign,
  Phone,
  ArrowRight,
  X,
  Gift,
  Check,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { ALL_CITIES, isUpcomingCity } from '@/data/cities';

export default function VendorsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeVendor, setActiveVendor] = useState<Vendor | null>(null);

  // Vendor Registration Form State
  const [brandName, setBrandName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('Ceramics & Pottery');
  const [instagram, setInstagram] = useState('');
  const [productDetails, setProductDetails] = useState('');
  const [locations, setLocations] = useState<string[]>(['Addis Ababa']);
  const [submitted, setSubmitted] = useState(false);

  const availableCities = ALL_CITIES;

  const toggleLocation = (city: string) => {
    setLocations((prev) =>
      prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city]
    );
  };

  const handleSelectAllLocations = () => {
    if (locations.length === availableCities.length) {
      setLocations([]);
    } else {
      setLocations([...availableCities]);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const categories = [
    'All',
    'Skincare & Wellness',
    'Ceramics & Pottery',
    'Textiles & Weaving',
    'Candles & Fragrance',
    'Food & Preserves',
    'Leather Goods',
    'Paper & Stationery',
  ];

  const formCategories = [
    'Ceramics & Pottery',
    'Textiles & Weaving',
    'Skincare & Wellness',
    'Candles & Fragrance',
    'Leather Goods',
    'Food & Preserves',
    'Paper & Stationery',
    'Jewelry & Accessories',
    'Art & Home Decor',
  ];

  const filteredVendors = VENDORS.filter(
    (v) => selectedCategory === 'All' || v.category === selectedCategory
  );

  const vendorProducts = activeVendor
    ? PRODUCTS.filter(
        (p) => p.vendorId === activeVendor.id || p.brand === activeVendor.brandName
      )
    : [];

  return (
    <div className="w-full">
      {/* Intro Header */}
      <section className="bg-[#F7F3EE] pt-16 pb-12 border-b border-[#DDD5C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="eyebrow block mb-2">OUR ARTISAN COMMUNITY</span>
          <h1 className="text-4xl sm:text-6xl font-serif text-[#1E3A2F] mb-4">
            Meet the{' '}
            <span className="font-script text-[#C4622D] italic lowercase text-5xl sm:text-7xl">
              makers
            </span>{' '}
            behind every piece.
          </h1>
          <p className="text-sm sm:text-base text-[#4A5D55] max-w-2xl leading-relaxed mb-8">
            Explore the independent Ethiopian studios, weaving cooperatives, botanical
            apothecaries, and specialty roasters that bring Urban Finds to life.
          </p>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#1E3A2F] text-[#F7F3EE] shadow-sm'
                    : 'bg-white text-[#4A5D55] border border-[#DDD5C8] hover:border-[#1E3A2F]'
                }`}
              >
                {cat === 'All' ? 'All Makers' : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Vendors Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVendors.map((vendor) => {
              const count = PRODUCTS.filter(
                (p) => p.vendorId === vendor.id || p.brand === vendor.brandName
              ).length;

              return (
                <div
                  key={vendor.id}
                  onClick={() => setActiveVendor(vendor)}
                  className="cursor-pointer bg-[#F7F3EE] rounded-3xl border border-[#DDD5C8] overflow-hidden flex flex-col justify-between group hover:shadow-xl hover:border-[#1E3A2F] transition-all duration-300"
                >
                  <div>
                    {/* Cover banner */}
                    <div className="relative h-48 w-full overflow-hidden bg-[#EDE8E0]">
                      <img
                        src={vendor.images[0] || vendor.logo}
                        alt={vendor.brandName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-[#1E3A2F] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                        {vendor.category}
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <img
                          src={vendor.logo}
                          alt={vendor.brandName}
                          className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm shrink-0"
                        />
                        <div>
                          <h3 className="font-serif text-2xl text-[#1E3A2F] leading-tight group-hover:text-[#C4622D] transition-colors">
                            {vendor.brandName}
                          </h3>
                          <div className="text-xs text-[#8A9690] flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {vendor.location}
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-[#4A5D55] leading-relaxed mb-4">
                        {vendor.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-white border-t border-[#DDD5C8] flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#8A9690]">
                      {count} Handcrafted Items
                    </span>
                    <span className="font-bold text-[#1E3A2F] group-hover:text-[#C4622D] inline-flex items-center gap-1">
                      Read Story <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dedicated Vendor Registration Form Section */}
      <section id="register" className="py-20 bg-[#F7F3EE] border-t border-[#DDD5C8]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="eyebrow block mb-2">JOIN OUR ARTISAN COMMUNITY</span>
            <h2 className="text-3xl sm:text-5xl font-serif text-[#1E3A2F] mb-3">
              Vendor Registration
            </h2>
            <p className="text-sm sm:text-base text-[#4A5D55] max-w-xl mx-auto leading-relaxed">
              Showcase your handmade products at our bazaars and curated gift boxes.
              Select where you wish to participate across Ethiopia.
            </p>
          </div>

          {submitted ? (
            <div className="bg-white rounded-3xl border border-[#DDD5C8] p-10 sm:p-14 text-center space-y-4 shadow-sm animate-fade-in">
              <div className="w-20 h-20 rounded-full bg-[#ECF1EE] text-[#1E3A2F] flex items-center justify-center text-4xl mx-auto">
                <CheckCircle2 className="w-10 h-10 text-[#2D5040]" />
              </div>
              <span className="eyebrow block">REGISTRATION SUBMITTED</span>
              <h3 className="font-serif text-3xl text-[#1E3A2F]">
                Thank you, {brandName || contactName}!
              </h3>
              <p className="text-sm text-[#4A5D55] max-w-md mx-auto leading-relaxed">
                We have received your vendor registration for{' '}
                <strong>
                  {locations.length > 0 ? locations.join(', ') : 'All Locations'}
                </strong>
                . Our curator team will review your craft details and reach out at{' '}
                <strong>{phone || email}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
              >
                Register Another Brand
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleRegisterSubmit}
              className="bg-white rounded-3xl border border-[#DDD5C8] p-6 sm:p-10 shadow-sm space-y-6"
            >
              <div>
                <h3 className="font-serif text-2xl text-[#1E3A2F] mb-1">
                  Artisan Application Form
                </h3>
                <p className="text-xs text-[#8A9690]">
                  Tell us about your brand, what you make, and where you would like to participate.
                </p>
              </div>

              {/* Brand & Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#8A9690] block mb-2">
                    Brand / Studio Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="e.g. Entoto Pottery Studio"
                    className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#8A9690] block mb-2">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Dawit Mekonnen"
                    className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                  />
                </div>
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#8A9690] block mb-2">
                    Phone Number (Telegram / WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+251 91 234 5678"
                    className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#8A9690] block mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="studio@example.com"
                    className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                  />
                </div>
              </div>

              {/* Craft Category & Instagram */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#8A9690] block mb-2">
                    Craft Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                  >
                    {formCategories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#8A9690] block mb-2">
                    Instagram Handle / Portfolio Link
                  </label>
                  <input
                    type="text"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    placeholder="@yourcraftstudio"
                    className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                  />
                </div>
              </div>

              {/* What products they have */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#8A9690] block mb-2">
                  What Products Do You Have & Sell? *
                </label>
                <textarea
                  rows={3}
                  required
                  value={productDetails}
                  onChange={(e) => setProductDetails(e.target.value)}
                  placeholder="Describe the items you make (e.g., hand-thrown coffee cups, woven cotton shawls, organic lavender soaps, beeswax candles) and average price range..."
                  className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl p-3 text-xs outline-none focus:border-[#1E3A2F] leading-relaxed"
                />
              </div>

              {/* Where they want to participate: every active and upcoming city, or all of the above */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#8A9690]">
                    Where Do You Want To Participate? *
                  </label>
                  <button
                    type="button"
                    onClick={handleSelectAllLocations}
                    className="text-xs font-bold text-[#C4622D] hover:underline"
                  >
                    {locations.length === availableCities.length
                      ? 'Deselect All'
                      : '✓ Choose All of the Above'}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {availableCities.map((city) => {
                    const isSelected = locations.includes(city);
                    return (
                      <div
                        key={city}
                        onClick={() => toggleLocation(city)}
                        className={`cursor-pointer rounded-2xl p-4 border-2 transition-all flex items-center justify-between ${
                          isSelected
                            ? 'border-[#1E3A2F] bg-[#ECF1EE] font-semibold text-[#1E3A2F]'
                            : 'border-[#DDD5C8] bg-[#F7F3EE] text-[#4A5D55] hover:border-[#1E3A2F]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <MapPin
                            className={`w-4 h-4 ${
                              isSelected ? 'text-[#C4622D]' : 'text-[#8A9690]'
                            }`}
                          />
                          <span className="text-xs">{city}</span>
                          {isUpcomingCity(city) && (
                            <span className="text-[9px] font-bold uppercase tracking-wider text-[#C4622D] bg-[#F6EDE5] px-1.5 py-0.5 rounded">
                              Soon
                            </span>
                          )}
                        </div>
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                            isSelected
                              ? 'bg-[#1E3A2F] text-white'
                              : 'border border-[#DDD5C8]'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p className="text-[11px] text-[#8A9690] mt-2">
                  You can select one city, multiple cities, or use &ldquo;Choose All of the Above&rdquo; to participate in all three locations.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] py-4 rounded-full text-xs font-semibold uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Submit Vendor Registration</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Vendor Detail Modal */}
      {activeVendor && (
        <div className="fixed inset-0 z-50 bg-[#1E3A2F]/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-slide-up">
            <button
              type="button"
              onClick={() => setActiveVendor(null)}
              className="sticky top-4 float-right mr-4 mt-4 z-10 bg-white/90 rounded-full p-2 text-[#1E3A2F] hover:bg-[#EDE8E0] shadow-sm"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 border-b border-[#DDD5C8] pb-6">
                <img
                  src={activeVendor.logo}
                  alt={activeVendor.brandName}
                  className="w-20 h-20 rounded-full object-cover border-2 border-[#DDD5C8]"
                />
                <div>
                  <span className="eyebrow block mb-1">{activeVendor.category}</span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#1E3A2F]">
                    {activeVendor.brandName}
                  </h2>
                  <p className="text-xs text-[#8A9690] mt-1">
                    Founded by {activeVendor.contactName} &middot; {activeVendor.location}
                  </p>
                  <div className="flex flex-wrap gap-4 text-xs text-[#4A5D55] mt-2">
                    <span className="flex items-center gap-1">
                      <AtSign className="w-3.5 h-3.5 text-[#C4622D]" />{' '}
                      {activeVendor.instagram}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-[#C4622D]" />{' '}
                      {activeVendor.phone}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-serif text-xl text-[#1E3A2F] mb-2">Their Story</h4>
                <p className="text-sm text-[#4A5D55] leading-relaxed">
                  {activeVendor.story}
                </p>
              </div>

              <div className="bg-[#ECF1EE] border-l-4 border-[#1E3A2F] rounded-r-2xl p-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A2F] mb-1">
                  Mission
                </div>
                <p className="text-xs sm:text-sm italic text-[#1E3A2F]/90">
                  &ldquo;{activeVendor.mission}&rdquo;
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-serif text-xl text-[#1E3A2F]">
                    Products by {activeVendor.brandName} ({vendorProducts.length})
                  </h4>
                  <Link
                    href="/gift-builder"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4622D] hover:underline"
                  >
                    <Gift className="w-3.5 h-3.5" /> Add to Gift Box &rarr;
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {vendorProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 bg-[#F7F3EE] p-3 rounded-2xl border border-[#DDD5C8]"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-xs text-[#1E3A2F] truncate">
                          {p.name}
                        </div>
                        <div className="font-serif font-bold text-sm text-[#C4622D]">
                          {p.price.toLocaleString()} {p.currency}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
