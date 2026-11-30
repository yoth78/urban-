'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1E3A2F] text-[#F7F3EE]/70 pt-16 pb-8 border-t border-[#152A22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-1">
            <div className="font-extrabold tracking-wider text-xl uppercase text-[#F7F3EE] mb-2">
              URBAN <em className="font-serif italic font-normal text-2xl text-[#C4622D] lowercase">Finds</em>
            </div>
            <p className="text-xs leading-relaxed text-[#F7F3EE]/70 mb-4">
              A curated platform connecting independent Ethiopian artisans, bazaars, and bespoke gifting rituals — woven together in Addis Ababa, Hawassa, and Adama.
            </p>
            <div className="font-script text-xl text-[#F8D580]">
              Locally Made. Globally Inspired.
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h5 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7F3EE]/40 mb-4">
              Explore & Shop
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-[#F8D580] transition-colors">
                  About Urban Finds
                </Link>
              </li>
              <li>
                <Link href="/vendors" className="hover:text-[#F8D580] transition-colors">
                  Explore Makers
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#F8D580] transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-[#F8D580] transition-colors">
                  Seasonal Packages
                </Link>
              </li>
              <li>
                <Link href="/gift-builder" className="hover:text-[#F8D580] transition-colors">
                  Build Your Own Gift Box
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h5 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7F3EE]/40 mb-4">
              Community & Editorial
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/bazaars" className="hover:text-[#F8D580] transition-colors">
                  Bazaars Calendar
                </Link>
              </li>
              <li>
                <Link href="/craft-sessions" className="hover:text-[#F8D580] transition-colors">
                  Craft Sessions & Workshops
                </Link>
              </li>
              <li>
                <Link href="/magazine" className="hover:text-[#F8D580] transition-colors">
                  Quarterly Magazine
                </Link>
              </li>
              <li>
                <Link href="/apply" className="hover:text-[#F8D580] transition-colors">
                  Become a Vendor / Partner
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h5 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7F3EE]/40 mb-4">
              Concierge & Studio
            </h5>
            <div className="text-xs space-y-2 text-[#F7F3EE]/70">
              <p>📍 Bole Studio, Addis Ababa, Ethiopia</p>
              <p>🕒 Mon – Sat, 9:00 AM – 6:00 PM</p>
              <p>✉️ gifts@urbanfinds.et</p>
              <div className="pt-2">
                <Link href="/admin/requests" className="inline-block text-[11px] text-[#F8D580] underline">
                  Admin & Gift Inquiries Dashboard &rarr;
                </Link>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-[#F7F3EE]/10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-[#F7F3EE]/40 gap-3">
          <div>&copy; 2026 Urban Finds. Crafted with care in Addis Ababa, Ethiopia.</div>
          <div className="flex gap-4">
            <span>Handmade</span>
            <span>&bull;</span>
            <span>Ethical</span>
            <span>&bull;</span>
            <span>Small-Batch</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
