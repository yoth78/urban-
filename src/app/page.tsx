'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Sparkles,
  MapPin,
  Calendar,
  Compass,
  Heart,
  Feather,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { BAZAARS } from '@/data/mockData';

export default function HomePage() {
  const upcomingBazaars = BAZAARS.filter((b) => b.status === 'upcoming').slice(0, 2);

  return (
    <div className="w-full bg-[#F7F3EE]">
      {/* 1. Hero Section – High-Quality Atmosphere Background with Subtle Dark Gradient */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        {/* Full-width rich atmosphere background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=2000&q=85"
            alt="Ethiopian handcrafted ceramics and studio craft"
            fill
            priority
            className="object-cover object-center scale-105 transition-transform duration-1000"
          />
          {/* Subtle multi-layered editorial dark gradient overlay for crystal clear contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#152820] via-[#1E3A2F]/80 to-[#152820]/85" />
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#F8D580_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        </div>

        {/* Hero Content */}
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.25em] bg-white/10 text-[#F8D580] backdrop-blur-md border border-white/15 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5" />
            Curated &middot; Community &middot; Craft
          </span>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal tracking-tight text-[#F7F3EE] leading-[1.08]">
            Locally Made. <br />
            <span className="font-script text-[#F8D580] italic lowercase text-5xl sm:text-7xl lg:text-8xl">
              Globally
            </span>{' '}
            Inspired.
          </h1>

          <p className="text-base sm:text-xl text-[#F7F3EE]/85 max-w-2xl mx-auto leading-relaxed font-light">
            An independent Ethiopian creative platform dedicated to championing visionary
            studios, indigenous craft traditions, and vibrant community bazaars.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/about"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#C4622D] hover:bg-[#A3501E] text-white px-8 py-4 rounded-full text-xs font-semibold tracking-wider uppercase shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span>Discover Our Story</span>
              <ArrowRight className="w-4 h-4 text-[#F8D580]" />
            </Link>

            <Link
              href="/products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white hover:bg-white/10 px-8 py-4 rounded-full text-xs font-semibold tracking-wider uppercase backdrop-blur-sm transition-all duration-300"
            >
              <span>Explore The 3D Shop</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Who We Are – Brand Introduction */}
      <section className="py-24 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="eyebrow block">WHO WE ARE</span>
              <h2 className="text-3xl sm:text-5xl font-serif text-[#1E3A2F] leading-tight">
                A home for the makers <br />
                shaping{' '}
                <span className="font-script text-[#C4622D] italic lowercase text-4xl sm:text-5xl">
                  our cultural future.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#4A5D55] leading-relaxed pt-2">
                Urban Finds is not a commercial marketplace. We are a cultural collective and
                curation platform founded in Addis Ababa to bridge ancient artisanal techniques with
                contemporary design sensibility.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E3A2F] hover:text-[#C4622D] underline underline-offset-8 transition-colors"
                >
                  <span>Learn more about our mission</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-8 border border-[#DDD5C8] space-y-3 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-2xl bg-[#ECF1EE] text-[#1E3A2F] flex items-center justify-center">
                  <Feather className="w-6 h-6 text-[#C4622D]" />
                </div>
                <h3 className="font-serif text-2xl text-[#1E3A2F]">Authentic Provenance</h3>
                <p className="text-xs text-[#8A9690] leading-relaxed">
                  Every object carries the handprint and lineage of Ethiopian artisans—from Entoto
                  terracotta clays to Gulele heritage handwoven cottons.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-8 border border-[#DDD5C8] space-y-3 shadow-sm hover:shadow-md transition-shadow sm:translate-y-6">
                <div className="w-12 h-12 rounded-2xl bg-[#ECF1EE] text-[#1E3A2F] flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-[#1E3A2F]" />
                </div>
                <h3 className="font-serif text-2xl text-[#1E3A2F]">Dignified Livelihoods</h3>
                <p className="text-xs text-[#8A9690] leading-relaxed">
                  We champion fair-trade creator equity, sustainable highland botanical harvesting,
                  and direct studio partnerships across regional cities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Identity & Three Pillars */}
      <section className="py-24 bg-white border-y border-[#DDD5C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="eyebrow block">OUR PHILOSOPHY</span>
            <h2 className="text-3xl sm:text-5xl font-serif text-[#1E3A2F]">
              The Three Pillars of Urban Finds
            </h2>
            <p className="text-sm text-[#4A5D55] leading-relaxed">
              Rooted in reverence for craft, driven by communal resilience, and curated for modern
              living spaces worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#FAF7F2] rounded-3xl p-8 sm:p-10 border border-[#DDD5C8] flex flex-col justify-between space-y-6 group hover:border-[#1E3A2F] transition-all duration-300">
              <div className="space-y-4">
                <span className="font-serif text-3xl font-light text-[#C4622D]">01.</span>
                <h3 className="font-serif text-2xl text-[#1E3A2F]">Curated With Intent</h3>
                <p className="text-xs sm:text-sm text-[#4A5D55] leading-relaxed">
                  We reject mass production. We select only pieces made in intentional small batches
                  using wild organic botanicals, natural clays, and loom-spun raw cotton.
                </p>
              </div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#8A9690]">
                Small Batch Quality
              </div>
            </div>

            <div className="bg-[#FAF7F2] rounded-3xl p-8 sm:p-10 border border-[#DDD5C8] flex flex-col justify-between space-y-6 group hover:border-[#1E3A2F] transition-all duration-300">
              <div className="space-y-4">
                <span className="font-serif text-3xl font-light text-[#C4622D]">02.</span>
                <h3 className="font-serif text-2xl text-[#1E3A2F]">Community Centered</h3>
                <p className="text-xs sm:text-sm text-[#4A5D55] leading-relaxed">
                  Connecting makers and conscious patrons through seasonal open-air bazaars in
                  Addis Ababa, lakeside gatherings in Hawassa, and creative hubs in Adama.
                </p>
              </div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#8A9690]">
                Addis &middot; Hawassa &middot; Adama &middot; 7 more cities soon
              </div>
            </div>

            <div className="bg-[#FAF7F2] rounded-3xl p-8 sm:p-10 border border-[#DDD5C8] flex flex-col justify-between space-y-6 group hover:border-[#1E3A2F] transition-all duration-300">
              <div className="space-y-4">
                <span className="font-serif text-3xl font-light text-[#C4622D]">03.</span>
                <h3 className="font-serif text-2xl text-[#1E3A2F]">Living Heritage</h3>
                <p className="text-xs sm:text-sm text-[#4A5D55] leading-relaxed">
                  Centuries-old coffee ceremonies, traditional tibeb weaving geometries, and
                  indigenous pottery traditions reimagined for the modern home.
                </p>
              </div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#8A9690]">
                Tradition & Modernity
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Story & Visual Atmosphere Showcase */}
      <section className="py-24 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-[#DDD5C8]">
              <Image
                src="https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=1200&q=80"
                alt="Ethiopian handloom weaver craft atelier"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-8">
                <div className="text-white">
                  <div className="text-xs uppercase tracking-[0.2em] text-[#F8D580] font-bold mb-1">
                    Atelier Spotlight
                  </div>
                  <div className="font-serif text-2xl">Preserving Centuries of Handloom Wisdom</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <span className="eyebrow block">OUR ORIGIN & PURPOSE</span>
              <h2 className="text-3xl sm:text-5xl font-serif text-[#1E3A2F] leading-tight">
                Objects that carry <br />
                <span className="font-script text-[#C4622D] italic lowercase text-4xl sm:text-5xl">
                  meaning and soul.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#4A5D55] leading-relaxed">
                In an era dominated by rapid synthetic production, Urban Finds was founded to slow
                down and celebrate tactile craftsmanship. Every glaze on an Entoto espresso cup is
                mixed by hand; every cotton thread on a Gulele scarf is spun on traditional drop
                spindles.
              </p>
              <p className="text-sm sm:text-base text-[#4A5D55] leading-relaxed">
                When you support an Urban Finds creator, you preserve a multi-generational legacy
                and keep the cultural heartbeat of our cities vibrant and thriving.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/vendors"
                  className="inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <span>Meet Our Independent Makers</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border border-[#DDD5C8] hover:border-[#1E3A2F] bg-white text-[#1E3A2F] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <span>Read Full Brand Manifesto</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Community Bazaars & Gatherings (Brand Highlight, not individual products) */}
      <section className="py-24 bg-white border-t border-[#DDD5C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
            <div>
              <span className="eyebrow block mb-1">CULTURAL GATHERINGS</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#1E3A2F]">
                Open-Air Community Bazaars
              </h2>
            </div>
            <Link
              href="/bazaars"
              className="text-xs font-bold uppercase tracking-wider text-[#1E3A2F] hover:text-[#C4622D] underline underline-offset-4"
            >
              View all upcoming gatherings &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingBazaars.map((bazaar) => (
              <Link
                key={bazaar.id}
                href="/bazaars"
                className="group bg-[#FAF7F2] rounded-3xl border border-[#DDD5C8] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#EDE8E0]">
                    <img
                      src={bazaar.image}
                      alt={bazaar.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[#1E3A2F] text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                      {bazaar.city}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-3">
                    <span className="eyebrow block text-[#C4622D]">UPCOMING CULTURAL EVENT</span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#1E3A2F] group-hover:text-[#C4622D] transition-colors leading-tight">
                      {bazaar.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A5D55] leading-relaxed line-clamp-2">
                      {bazaar.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 flex flex-wrap gap-4 text-xs text-[#8A9690] border-t border-[#DDD5C8]/60 pt-4">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-[#C4622D]" />
                    {new Date(bazaar.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#C4622D]" />
                    {bazaar.location}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Editorial Invitation & CTA to Explore the Shop */}
      <section className="py-24 bg-[#1E3A2F] text-[#F7F3EE] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F8D580_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <span className="eyebrow text-[#F8D580] block">BEGIN YOUR DISCOVERY</span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#F7F3EE] leading-tight">
            Step into our{' '}
            <span className="font-script text-[#F8D580] italic lowercase text-5xl sm:text-6xl lg:text-7xl">
              immersive showroom.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#F7F3EE]/80 max-w-xl mx-auto leading-relaxed font-light">
            Browse our virtual gallery exhibition to inspect handpicked works, meet independent
            Ethiopian makers, and curate custom gift orders.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C4622D] hover:bg-[#A3501E] text-white px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg transition-all"
            >
              <span>Enter 3D Showroom</span>
              <ArrowRight className="w-4 h-4 text-[#F8D580]" />
            </Link>

            <Link
              href="/gift-builder"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white hover:bg-white/10 px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
            >
              <span>Build Custom Gift Box</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
