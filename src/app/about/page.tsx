import React from 'react';
import Link from 'next/link';
import { Sparkles, Heart, Compass, ShieldCheck, MapPin, Users, ArrowRight } from 'lucide-react';
import { UPCOMING_CITIES } from '@/data/cities';

export default function AboutPage() {
  return (
    <div className="w-full">
      
      {/* Intro Header */}
      <section className="bg-[#F7F3EE] pt-16 pb-14 border-b border-[#DDD5C8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="eyebrow block mb-2">ABOUT URBAN FINDS</span>
          <h1 className="text-4xl sm:text-6xl font-serif text-[#1E3A2F] mb-6 leading-tight">
            A home for the makers <br />
            shaping <span className="font-script text-[#C4622D] italic lowercase text-5xl sm:text-7xl">our city.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#4A5D55] leading-relaxed max-w-2xl mx-auto">
            Urban Finds is a curated platform and marketplace celebrating Ethiopia&apos;s independent artisans, small-batch producers, and cultural innovators. We connect passionate makers with people who care about the story behind every object.
          </p>
        </div>
      </section>

      {/* Origin Story Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            <div className="space-y-6">
              <span className="eyebrow block">THE STORY</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#1E3A2F] leading-snug">
                Locally made with intention, <br />
                globally inspired by design.
              </h2>
              <p className="text-sm sm:text-base text-[#4A5D55] leading-relaxed">
                Urban Finds began as an intimate weekend gathering in Addis Ababa, born out of a desire to create a dedicated space where local artisans could showcase their work beyond mass markets.
              </p>
              <p className="text-sm sm:text-base text-[#4A5D55] leading-relaxed">
                From hand-thrown terracotta espresso cups fired with Mount Entoto clays, to hand-spun organic cotton netela scarves woven on Gulele pit looms, we champion makers who honor ancient techniques while designing for contemporary lifestyle aesthetics.
              </p>
              
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/vendors"
                  className="inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all shadow-md"
                >
                  <span>Meet Our Makers</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/bazaars"
                  className="inline-flex items-center gap-2 border border-[#DDD5C8] hover:border-[#1E3A2F] text-[#1E3A2F] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <span>Explore Bazaars</span>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-[#F7F3EE]">
                <img
                  src="https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=800&q=80"
                  alt="Ethiopian handloom artisan"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#EDE8E0] border border-[#DDD5C8] rounded-2xl p-5 shadow-lg max-w-xs hidden sm:block">
                <div className="font-serif text-2xl font-bold text-[#1E3A2F] mb-1">50+ Artisans</div>
                <p className="text-xs text-[#8A9690] leading-relaxed">
                  Collaborating across ceramics, handloom weaving, single-origin coffee, botanical skincare, and leathercraft.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* The 3 Core Pillars */}
      <section className="py-20 bg-[#F7F3EE] border-t border-[#DDD5C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow block mb-2">OUR GUIDING PRINCIPLES</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#1E3A2F]">The Urban Finds Triad</h2>
            <p className="text-sm text-[#4A5D55] mt-2">
              Every workshop, seasonal package, and custom gift box reflects our three core values.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white rounded-3xl p-8 border border-[#DDD5C8] shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#ECF1EE] text-[#1E3A2F] flex items-center justify-center text-2xl mb-6">
                ✨
              </div>
              <h3 className="font-serif text-2xl text-[#1E3A2F] mb-3">1. Curated Quality</h3>
              <p className="text-xs sm:text-sm text-[#4A5D55] leading-relaxed">
                We personally review every maker, workshop, and product. We champion clean ingredients, natural highland fibers, sustainable clay practices, and immaculate attention to finish.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-[#DDD5C8] shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#F6EDE5] text-[#C4622D] flex items-center justify-center text-2xl mb-6">
                🤝
              </div>
              <h3 className="font-serif text-2xl text-[#1E3A2F] mb-3">2. Community First</h3>
              <p className="text-xs sm:text-sm text-[#4A5D55] leading-relaxed">
                By purchasing through Urban Finds, you directly empower independent female handweavers, generational master potters, and organic agricultural smallholders across Ethiopia.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-[#DDD5C8] shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#EDE8E0] text-[#1E3A2F] flex items-center justify-center text-2xl mb-6">
                🌿
              </div>
              <h3 className="font-serif text-2xl text-[#1E3A2F] mb-3">3. Living Craft</h3>
              <p className="text-xs sm:text-sm text-[#4A5D55] leading-relaxed">
                Tradition is not static. Our makers blend centuries-old heritage—such as buna ceremonial wares, drop-spindle netela, and wild frankincense—with sleek, contemporary aesthetics.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Venues & Geographic Vision */}
      <section className="py-20 bg-[#1E3A2F] text-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="eyebrow text-[#F8D580] mb-2 block">CULTURAL HUBS & VENUES</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#F7F3EE] mb-4">
                From Addis Ababa across the Rift Valley
              </h2>
              <p className="text-sm sm:text-base text-[#F7F3EE]/80 leading-relaxed mb-6">
                Urban Finds began in Addis Ababa and is expanding physical marketplace venues, craft studio residencies, and digital storefronts to Hawassa and Adama — with Bishoftu, Arbaminch, Dire Dawa, Jijiga, Harar, Mekele and Bahir Dar next.
              </p>

              <div className="space-y-4 text-xs sm:text-sm text-[#F7F3EE]/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F8D580] shrink-0 mt-0.5" />
                  <div>
                    <strong>Addis Ababa (Flagship Hub):</strong> Regular bazaars at Friendship Park, workshops at our Bole studio, and artisan ateliers in Gulele.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F8D580] shrink-0 mt-0.5" />
                  <div>
                    <strong>Hawassa (Lakeside Residencies):</strong> Fostering Southern weavers, Sidama organic roasters, and bamboo artisans along the lake promenade.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F8D580] shrink-0 mt-0.5" />
                  <div>
                    <strong>Adama (Rift Valley Junction):</strong> Cultivating collaborations with leather crafters, woodcarvers, and central Ethiopian ceramic studios.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F8D580] shrink-0 mt-0.5" />
                  <div>
                    <strong>Coming soon:</strong>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {UPCOMING_CITIES.map((city) => (
                        <span
                          key={city}
                          className="px-2.5 py-1 rounded-full text-[11px] font-semibold border border-[#F8D580]/40 text-[#F8D580]"
                        >
                          {city}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <Link
                  href="/apply"
                  className="inline-flex items-center gap-2 bg-[#C4622D] hover:bg-[#A3501E] text-white px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg transition-all"
                >
                  <span>Apply as a Venue / Maker Partner</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden aspect-square bg-[#EDE8E0]">
                <img
                  src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"
                  alt="Ceramics studio"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square bg-[#EDE8E0] mt-6">
                <img
                  src="https://images.unsplash.com/photo-1601056639638-c53c44243615?auto=format&fit=crop&w=600&q=80"
                  alt="Textile weaving"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
