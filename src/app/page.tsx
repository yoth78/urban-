import React from 'react';
import Link from 'next/link';
import { Gift, Sparkles, ArrowRight, Calendar, MapPin } from 'lucide-react';
import GiftInspirationSection from '@/components/GiftInspirationSection';
import HomeGiftBoxShowcase from '@/components/HomeGiftBoxShowcase';
import { BAZAARS, CRAFT_SESSIONS, PRODUCTS } from '@/data/mockData';

export default function HomePage() {
  const nextBazaar = BAZAARS.find((b) => b.status === 'upcoming');
  const nextSession = CRAFT_SESSIONS[0];
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] bg-[#1E3A2F] text-[#F7F3EE] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-20">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F8D580_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="eyebrow text-[#F8D580] tracking-[0.25em] mb-4 inline-block">
            CURATED &middot; COMMUNITY &middot; CRAFT
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal tracking-tight text-[#F7F3EE] leading-[1.08] mb-6">
            Locally Made. <br />
            <span className="font-script text-[#F8D580] italic lowercase text-5xl sm:text-7xl lg:text-8xl">Globally</span> Inspired.
          </h1>
          <p className="text-base sm:text-lg text-[#F7F3EE]/80 max-w-2xl mx-auto leading-relaxed mb-10">
            A curated platform celebrating Ethiopia&apos;s independent makers, bazaars, and craft sessions — woven together in Addis Ababa, Hawassa, and Adama.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/gift-builder"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#C4622D] hover:bg-[#A3501E] text-white px-8 py-4 rounded-full text-sm font-semibold tracking-wider uppercase shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Gift className="w-4 h-4 text-[#F8D580]" />
              <span>Build Your Own Gift Box</span>
              <Sparkles className="w-4 h-4 text-[#F8D580]" />
            </Link>

            <Link
              href="/bazaars"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white hover:bg-white/10 px-8 py-4 rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-300"
            >
              <span>Explore Bazaars</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-20 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="eyebrow block mb-3">ABOUT URBAN FINDS</span>
              <h2 className="text-3xl sm:text-5xl font-serif text-[#1E3A2F] leading-tight">
                A home for the makers <br />
                shaping <span className="font-script text-[#C4622D] italic lowercase text-4xl sm:text-5xl">our city.</span>
              </h2>
            </div>
            <div className="space-y-4">
              <p className="text-sm sm:text-base text-[#4A5D55] leading-relaxed">
                Urban Finds is a curated marketplace celebrating Ethiopia&apos;s independent artisans and small-batch producers. We connect passionate makers with customers who care about the story behind every object.
              </p>
              <div className="flex flex-wrap gap-6 pt-1">
                <Link href="/about" className="text-sm font-semibold text-[#1E3A2F] underline underline-offset-4 hover:text-[#C4622D]">
                  Read our full story &rarr;
                </Link>
                <Link href="/vendors" className="text-sm font-semibold text-[#1E3A2F] underline underline-offset-4 hover:text-[#C4622D]">
                  Meet our makers &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Bazaar & Craft Session */}
      {(nextBazaar || nextSession) && (
        <section className="pb-20 bg-[#F7F3EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {nextBazaar && (
                <Link
                  href="/bazaars"
                  className="group bg-white rounded-3xl border border-[#DDD5C8] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#EDE8E0]">
                      <img
                        src={nextBazaar.image}
                        alt={nextBazaar.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 sm:p-8">
                      <span className="eyebrow block mb-2">UPCOMING BAZAAR</span>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#1E3A2F] mb-3 group-hover:text-[#C4622D] transition-colors">
                        {nextBazaar.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A5D55] leading-relaxed mb-4">
                        {nextBazaar.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 sm:px-8 pb-6 flex flex-wrap gap-4 text-xs text-[#8A9690]">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#C4622D]" />
                      {new Date(nextBazaar.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C4622D]" />
                      {nextBazaar.location}
                    </span>
                  </div>
                </Link>
              )}

              {nextSession && (
                <Link
                  href="/craft-sessions"
                  className="group bg-white rounded-3xl border border-[#DDD5C8] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#EDE8E0]">
                      <img
                        src={nextSession.image}
                        alt={nextSession.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 sm:p-8">
                      <span className="eyebrow block mb-2">NEXT CRAFT SESSION</span>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#1E3A2F] mb-3 group-hover:text-[#C4622D] transition-colors">
                        {nextSession.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A5D55] leading-relaxed mb-4">
                        {nextSession.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 sm:px-8 pb-6 flex flex-wrap gap-4 text-xs text-[#8A9690]">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#C4622D]" />
                      {new Date(nextSession.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C4622D]" />
                      {nextSession.location}
                    </span>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Featured Artisan Products */}
      <section className="py-20 bg-white border-t border-[#DDD5C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
            <div>
              <span className="eyebrow block mb-1">FEATURED CREATIONS</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#1E3A2F]">Handpicked From Our Makers</h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-[#1E3A2F] underline underline-offset-4 hover:text-[#C4622D]"
            >
              Explore all products &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href="/products"
                className="group bg-[#F7F3EE] rounded-2xl border border-[#DDD5C8] overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="aspect-square overflow-hidden bg-[#EDE8E0]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#C4622D] mb-1">
                    {product.brand}
                  </div>
                  <h4 className="font-semibold text-sm text-[#1E3A2F] truncate mb-1">
                    {product.name}
                  </h4>
                  <div className="font-serif font-bold text-base text-[#1E3A2F]">
                    {product.price.toLocaleString()} {product.currency}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Showcase: Build Your Own Gift Box */}
      <section className="py-20 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1E3A2F] text-[#F7F3EE] rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="eyebrow text-[#F8D580] mb-2 block">SEASONAL PACKAGES &middot; DEDICATED FEATURE</span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F7F3EE] mb-4">
                  Build Your Own <span className="font-script text-[#F8D580] italic lowercase text-4xl sm:text-5xl">Gift Box</span>
                </h2>
                <p className="text-sm sm:text-base text-[#F7F3EE]/80 leading-relaxed mb-6">
                  Experience a seamless, intuitive, and premium way to gift. Choose a recipient persona, set your spending budget with real-time tracking, pick an occasion, and select authentic hand-crafted products directly from Addis makers.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8 text-xs text-[#F7F3EE]/80">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#58D68D]" />
                    <span>Live Budget Tracker</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#58D68D]" />
                    <span>Handwritten Greeting Note</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#58D68D]" />
                    <span>8 Recipient Personas</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#58D68D]" />
                    <span>Doorstep Addis Delivery</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/gift-builder"
                    className="inline-flex items-center gap-2 bg-[#C4622D] hover:bg-[#A3501E] text-white px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg transition-all"
                  >
                    <span>Open Gift Builder</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/packages"
                    className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
                  >
                    <span>Seasonal Packages</span>
                  </Link>
                </div>
              </div>

              <div className="relative">
                <HomeGiftBoxShowcase />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gift Inspiration Collections Section */}
      <GiftInspirationSection />
    </div>
  );
}
