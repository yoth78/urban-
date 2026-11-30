'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { INSPIRATION_COLLECTIONS, InspirationCollection } from '@/data/mockData';
import { ArrowRight, Sparkles } from 'lucide-react';

interface GiftInspirationSectionProps {
  onSelectCollection?: (col: InspirationCollection) => void;
  title?: string;
  subtitle?: string;
}

export default function GiftInspirationSection({
  onSelectCollection,
  title = "Curated Gift Inspiration",
  subtitle = "Not sure where to start? Discover popular combinations handcrafted by our maker community. Click to load any collection into your Gift Builder and customize freely.",
}: GiftInspirationSectionProps) {
  return (
    <section className="py-16 md:py-24 bg-[#EDE8E0]/60 border-t border-[#DDD5C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="eyebrow flex items-center justify-center gap-1.5 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#C4622D]" />
            CURATED COLLECTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#1E3A2F] mb-3">
            {title}
          </h2>
          <p className="text-sm text-[#4A5D55] leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* 8 Curated Collections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSPIRATION_COLLECTIONS.map((col) => (
            <div
              key={col.id}
              className="group bg-white rounded-2xl border border-[#DDD5C8] overflow-hidden shadow-sm hover:shadow-xl hover:border-[#1E3A2F] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Photo */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDE8E0]">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#1E3A2F]/90 backdrop-blur-sm text-[#F7F3EE] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                    {col.tag}
                  </div>
                </div>

                {/* Body */}
                <div className="p-5">
                  <div className="text-[11px] font-semibold text-[#C4622D] uppercase tracking-wider mb-1">
                    {col.recipient} &middot; {col.theme}
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#1E3A2F] mb-2 group-hover:text-[#C4622D] transition-colors">
                    {col.title}
                  </h3>
                  <p className="text-xs text-[#4A5D55] leading-relaxed line-clamp-2">
                    {col.description}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="px-5 pb-5 pt-3 border-t border-[#DDD5C8]/50 flex items-center justify-between mt-auto">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#8A9690] block">Price</span>
                  <span className="font-serif font-bold text-lg text-[#1E3A2F]">
                    {col.priceLabel}
                  </span>
                </div>

                {onSelectCollection ? (
                  <button
                    type="button"
                    onClick={() => onSelectCollection(col)}
                    className="inline-flex items-center gap-1.5 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] text-xs font-semibold px-3.5 py-2 rounded-full transition-all duration-200 shadow-sm"
                  >
                    <span>Build Box</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    href={`/gift-builder?collection=${col.id}`}
                    className="inline-flex items-center gap-1.5 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] text-xs font-semibold px-3.5 py-2 rounded-full transition-all duration-200 shadow-sm"
                  >
                    <span>Customize</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
