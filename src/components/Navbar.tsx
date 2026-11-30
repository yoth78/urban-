'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Gift, Menu, X, Sparkles, BookOpen } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mainLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Bazaars', href: '/bazaars' },
    { label: 'Craft Sessions', href: '/craft-sessions' },
    { label: 'Vendors', href: '/vendors' },
    { label: 'Products', href: '/products' },
    { label: 'Seasonal', href: '/packages' },
    { label: 'Magazine', href: '/magazine' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#F7F3EE]/95 backdrop-blur-md border-b border-[#DDD5C8] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex flex-col group shrink-0">
            <div className="font-extrabold tracking-wider text-xl uppercase text-[#1E3A2F] flex items-center gap-1.5">
              <span>URBAN</span>
              <span className="font-serif italic font-normal text-2xl text-[#C4622D] lowercase group-hover:tracking-widest transition-all">
                Finds
              </span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A9690] font-medium">
              Locally Made. <em className="font-serif italic text-[#C4622D] normal-case">Globally Inspired.</em>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            {mainLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs xl:text-sm font-medium transition-colors ${
                    active
                      ? 'text-[#C4622D] font-bold underline underline-offset-8 decoration-2'
                      : 'text-[#4A5D55] hover:text-[#1E3A2F]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/apply"
              className="text-xs font-semibold text-[#4A5D55] hover:text-[#1E3A2F] px-3 py-2 rounded-full border border-[#DDD5C8] hover:border-[#1E3A2F] transition-all"
            >
              Become a Partner
            </Link>

            <Link
              href="/gift-builder"
              className="inline-flex items-center gap-1.5 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <Gift className="w-3.5 h-3.5 text-[#F8D580]" />
              <span>Gift Builder</span>
              <Sparkles className="w-3 h-3 text-[#F8D580] animate-pulse" />
            </Link>
          </div>

          {/* Mobile hamburger button */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              href="/gift-builder"
              className="inline-flex items-center gap-1 bg-[#1E3A2F] text-[#F7F3EE] px-3 py-1.5 rounded-full text-[11px] font-semibold sm:hidden"
            >
              <Gift className="w-3 h-3 text-[#F8D580]" />
              <span>Builder</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#1E3A2F] p-2 rounded-md hover:bg-[#EDE8E0] transition-colors"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F7F3EE] border-b border-[#DDD5C8] px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fade-in">
          {mainLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-xl text-sm font-medium ${
                isActive(link.href)
                  ? 'bg-[#EDE8E0] text-[#C4622D] font-bold'
                  : 'text-[#4A5D55] hover:bg-[#EDE8E0]'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-[#DDD5C8] flex flex-col gap-2">
            <Link
              href="/apply"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center py-2.5 rounded-xl border border-[#DDD5C8] text-xs font-semibold text-[#1E3A2F]"
            >
              Become a Vendor / Partner
            </Link>
            <Link
              href="/gift-builder"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#1E3A2F] text-white text-xs font-semibold uppercase tracking-wider"
            >
              <Gift className="w-4 h-4 text-[#F8D580]" />
              <span>Build Your Own Gift Box</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
