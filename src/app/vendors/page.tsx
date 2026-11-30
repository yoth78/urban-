'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { VENDORS, PRODUCTS, Vendor } from '@/data/mockData';
import { MapPin, AtSign, Phone, ArrowRight, X, Gift } from 'lucide-react';

export default function VendorsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeVendor, setActiveVendor] = useState<Vendor | null>(null);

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

  const filteredVendors = VENDORS.filter(
    (v) => selectedCategory === 'All' || v.category === selectedCategory
  );

  const vendorProducts = activeVendor
    ? PRODUCTS.filter((p) => p.vendorId === activeVendor.id || p.brand === activeVendor.brandName)
    : [];

  return (
    <div className="w-full">
      {/* Intro Header */}
      <section className="bg-[#F7F3EE] pt-16 pb-12 border-b border-[#DDD5C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="eyebrow block mb-2">OUR ARTISAN COMMUNITY</span>
          <h1 className="text-4xl sm:text-6xl font-serif text-[#1E3A2F] mb-4">
            Meet the <span className="font-script text-[#C4622D] italic lowercase text-5xl sm:text-7xl">makers</span> behind every piece.
          </h1>
          <p className="text-sm sm:text-base text-[#4A5D55] max-w-2xl leading-relaxed mb-8">
            Explore the independent Ethiopian studios, weaving cooperatives, botanical apothecaries, and specialty roasters that bring Urban Finds to life.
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
                    <span className="font-semibold text-[#8A9690]">{count} Handcrafted Items</span>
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

      {/* Become a Vendor CTA */}
      <section className="py-16 bg-[#EDE8E0] border-t border-[#DDD5C8]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <span className="eyebrow block mb-2">FOR MAKERS & ARTISANS</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#1E3A2F] mb-3">
            Want to join our maker community?
          </h2>
          <p className="text-sm text-[#4A5D55] mb-6 leading-relaxed">
            We welcome small-batch creators, studios, and artisan cooperatives across Addis Ababa, Hawassa, and Adama.
          </p>
          <Link
            href="/apply"
            className="inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-md transition-all"
          >
            <span>Apply to Sell</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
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
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#1E3A2F]">{activeVendor.brandName}</h2>
                  <p className="text-xs text-[#8A9690] mt-1">
                    Founded by {activeVendor.contactName} &middot; {activeVendor.location}
                  </p>
                  <div className="flex flex-wrap gap-4 text-xs text-[#4A5D55] mt-2">
                    <span className="flex items-center gap-1"><AtSign className="w-3.5 h-3.5 text-[#C4622D]" /> {activeVendor.instagram}</span>
                    <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-[#C4622D]" /> {activeVendor.phone}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-serif text-xl text-[#1E3A2F] mb-2">Their Story</h4>
                <p className="text-sm text-[#4A5D55] leading-relaxed">{activeVendor.story}</p>
              </div>

              <div className="bg-[#ECF1EE] border-l-4 border-[#1E3A2F] rounded-r-2xl p-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A2F] mb-1">Mission</div>
                <p className="text-xs sm:text-sm italic text-[#1E3A2F]/90">&ldquo;{activeVendor.mission}&rdquo;</p>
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
                        <div className="font-semibold text-xs text-[#1E3A2F] truncate">{p.name}</div>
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
