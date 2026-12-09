'use client';

import React, { useState } from 'react';
import { MAGAZINE_ARTICLES, MagazineArticle } from '@/data/mockData';
import { BookOpen, PenTool, Mail, ArrowRight, X, CheckCircle2 } from 'lucide-react';

export default function MagazinePage() {
  const [selectedArticle, setSelectedArticle] = useState<MagazineArticle | null>(null);
  const [writerModalOpen, setWriterModalOpen] = useState(false);
  const [writerSubmitted, setWriterSubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleWriterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setWriterSubmitted(true);
    setTimeout(() => {
      setWriterSubmitted(false);
      setWriterModalOpen(false);
    }, 2400);
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div className="w-full">
      {/* Editorial Hero */}
      <section className="bg-[#1E3A2F] text-[#F7F3EE] pt-16 pb-16 border-b border-[#152A22]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="eyebrow text-[#F8D580] block mb-2">URBAN FINDS QUARTERLY MAGAZINE</span>
              <h1 className="text-4xl sm:text-6xl font-serif text-[#F7F3EE] mb-4">
                Stories of <span className="font-script text-[#F8D580] italic lowercase text-5xl sm:text-7xl">craft</span> & culture.
              </h1>
              <p className="text-sm sm:text-base text-[#F7F3EE]/80 max-w-2xl leading-relaxed">
                A quarterly publication documenting Ethiopia&apos;s living design traditions, independent studios, and the artisans shaping our creative landscape.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setWriterModalOpen(true)}
              className="inline-flex items-center gap-2 bg-[#C4622D] hover:bg-[#A3501E] text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg transition-all self-start"
            >
              <PenTool className="w-4 h-4" />
              <span>Apply to Become a Writer</span>
            </button>
          </div>
        </div>
      </section>

      {/* Quarterly Issues Grid */}
      <section className="py-16 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="eyebrow block mb-1">QUARTERLY ARCHIVE</span>
            <h2 className="text-3xl font-serif text-[#1E3A2F]">Featured & Previous Issues</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MAGAZINE_ARTICLES.map((article) => (
              <div
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="cursor-pointer bg-white rounded-3xl border border-[#DDD5C8] overflow-hidden flex flex-col justify-between group hover:shadow-xl hover:border-[#1E3A2F] transition-all duration-300"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDE8E0]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#1E3A2F]/90 text-[#F8D580] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                      {article.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="text-[11px] font-semibold text-[#C4622D] mb-2">
                      {article.quarter.replace('&middot;', '·')} &middot; {article.readTime}
                    </div>
                    <h3 className="font-serif text-2xl text-[#1E3A2F] mb-3 group-hover:text-[#C4622D] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs text-[#4A5D55] leading-relaxed">{article.excerpt}</p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#DDD5C8]/60 flex items-center justify-between text-xs">
                  <span className="text-[#8A9690]">By {article.author}</span>
                  <span className="font-bold text-[#1E3A2F] inline-flex items-center gap-1">
                    Read Issue <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quarterly Sign Up Banner */}
      <section className="py-16 bg-white border-t border-[#DDD5C8]">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <span className="eyebrow block mb-2">SUBSCRIBE QUARTERLY</span>
          <h2 className="font-serif text-3xl text-[#1E3A2F] mb-3">Never miss a seasonal journal</h2>
          <p className="text-sm text-[#4A5D55] mb-6">
            Sign up to receive our digital quarterly magazine, maker interviews, and invitations to upcoming bazaars in Addis Ababa, Hawassa, Adama — and soon Bishoftu, Arbaminch, Dire Dawa, Jijiga, Harar, Mekele and Bahir Dar.
          </p>

          {newsletterSubscribed ? (
            <div className="bg-[#ECF1EE] text-[#1E3A2F] py-3 px-6 rounded-full text-xs font-semibold inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> You&apos;re subscribed to the Urban Finds Quarterly!
            </div>
          ) : (
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 bg-[#F7F3EE] border border-[#DDD5C8] rounded-full px-5 py-3 text-xs outline-none focus:border-[#1E3A2F]"
              />
              <button
                type="submit"
                className="bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
              >
                Sign Up
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-[#1E3A2F]/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-2xl relative animate-slide-up">
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              className="sticky top-0 float-right bg-[#F7F3EE] rounded-full p-2 text-[#1E3A2F] hover:bg-[#EDE8E0]"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="eyebrow block mb-2">{selectedArticle.category}</span>
            <h2 className="font-serif text-3xl text-[#1E3A2F] mb-2">{selectedArticle.title}</h2>
            <p className="text-xs text-[#8A9690] mb-6">
              By {selectedArticle.author} &middot; {selectedArticle.readTime}
            </p>
            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              className="w-full h-64 object-cover rounded-2xl mb-6"
            />
            <div className="space-y-4 text-sm text-[#4A5D55] leading-relaxed">
              <p>{selectedArticle.excerpt}</p>
              <p>
                Across Ethiopia&apos;s bustling markets and quiet highland workshops, a quiet design renaissance is taking shape. Independent studios are turning inward toward native volcanic clays, wild-harvested botanical resins, and heirloom hand-spun cotton—reinterpreting ancestral craft for contemporary homes.
              </p>
              <p>
                Through Urban Finds Quarterly, we invite readers inside these creative sanctuaries to honor the hands, stories, and patience embedded in every handmade object.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Apply to Become a Writer Modal */}
      {writerModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#1E3A2F]/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative animate-slide-up">
            <button
              type="button"
              onClick={() => setWriterModalOpen(false)}
              className="absolute top-4 right-4 text-[#8A9690] hover:text-[#1E3A2F] p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {writerSubmitted ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#2D5040] mx-auto" />
                <h3 className="font-serif text-2xl text-[#1E3A2F]">Pitch Received!</h3>
                <p className="text-xs text-[#4A5D55]">
                  Our editorial team will review your writing sample and reply within 5 days.
                </p>
              </div>
            ) : (
              <div>
                <span className="eyebrow block mb-1">EDITORIAL CONTRIBUTOR</span>
                <h3 className="font-serif text-2xl text-[#1E3A2F] mb-2">Apply to Become a Writer</h3>
                <p className="text-xs text-[#8A9690] mb-5">
                  Share stories on Ethiopian makers, craft traditions, or mindful design.
                </p>
                <form onSubmit={handleWriterSubmit} className="space-y-3.5 text-xs">
                  <div>
                    <label className="font-bold text-[#4A5D55] uppercase block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[#4A5D55] uppercase block mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="writer@example.com"
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[#4A5D55] uppercase block mb-1">Story Pitch / Portfolio Link *</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Tell us what you'd love to write about for our next quarterly issue..."
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl p-3 outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] py-3 rounded-full font-semibold uppercase tracking-wider transition-all"
                  >
                    Submit Writer Application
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
