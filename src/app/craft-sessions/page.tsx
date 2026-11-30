'use client';

import React, { useState } from 'react';
import { CRAFT_SESSIONS, CraftSession } from '@/data/mockData';
import { Calendar, Clock, MapPin, Users, Sparkles, X, CheckCircle2 } from 'lucide-react';

export default function CraftSessionsPage() {
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [selectedSession, setSelectedSession] = useState<CraftSession | null>(null);
  const [bookedIds, setBookedIds] = useState<number[]>([]);
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [attendeeName, setAttendeeName] = useState('');
  const [attendeePhone, setAttendeePhone] = useState('');
  const [attendeeEmail, setAttendeeEmail] = useState('');

  const levels = [
    { id: 'all', label: 'All Levels' },
    { id: 'beginner', label: 'Beginner' },
    { id: 'intermediate', label: 'Intermediate' },
    { id: 'all_levels', label: 'Open to Everyone' },
  ];

  const filteredSessions = CRAFT_SESSIONS.filter(
    (s) => levelFilter === 'all' || s.level === levelFilter
  );

  const handleBookSeat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSession) return;
    setBookedIds((prev) => [...prev, selectedSession.id]);
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedSession(null);
      setAttendeeName('');
      setAttendeePhone('');
      setAttendeeEmail('');
    }, 2400);
  };

  return (
    <div className="w-full">
      {/* Intro */}
      <section className="bg-[#F7F3EE] pt-16 pb-12 border-b border-[#DDD5C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="eyebrow block mb-2">CRAFT SESSIONS</span>
          <h1 className="text-4xl sm:text-6xl font-serif text-[#1E3A2F] mb-4">
            Learn something <span className="font-script text-[#C4622D] italic lowercase text-5xl sm:text-7xl">beautiful.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#4A5D55] max-w-2xl leading-relaxed mb-8">
            Intimate hands-on workshops hosted by our master makers — pottery, botanical candle pouring, pit-loom weaving, and highland leathercraft. All materials provided.
          </p>

          {/* Level filter */}
          <div className="flex flex-wrap gap-2">
            {levels.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setLevelFilter(lvl.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  levelFilter === lvl.id
                    ? 'bg-[#1E3A2F] text-[#F7F3EE] shadow-sm'
                    : 'bg-white text-[#4A5D55] border border-[#DDD5C8] hover:border-[#1E3A2F]'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Workshops Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredSessions.map((session) => {
              const extraBooked = bookedIds.filter((id) => id === session.id).length;
              const seatsLeft = Math.max(0, session.capacity - session.seatsTaken - extraBooked);

              return (
                <div
                  key={session.id}
                  className="bg-[#F7F3EE] rounded-3xl border border-[#DDD5C8] overflow-hidden flex flex-col justify-between group hover:shadow-xl transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EDE8E0]">
                      <img
                        src={session.image}
                        alt={session.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-[#1E3A2F] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                        {session.level.replace('_', ' ')}
                      </div>
                      <div
                        className={`absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm ${
                          seatsLeft > 0
                            ? 'bg-[#1E3A2F] text-[#A9DFBF]'
                            : 'bg-[#C0392B] text-white'
                        }`}
                      >
                        {seatsLeft > 0 ? `${seatsLeft} seats left` : 'Session Full'}
                      </div>
                    </div>

                    <div className="p-6 sm:p-7">
                      <div className="text-xs font-semibold text-[#C4622D] mb-1">
                        Hosted by {session.hostName}
                      </div>
                      <h3 className="font-serif text-2xl text-[#1E3A2F] mb-2">{session.name}</h3>
                      <p className="text-xs sm:text-sm text-[#4A5D55] leading-relaxed mb-5">
                        {session.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#4A5D55] pt-4 border-t border-[#DDD5C8]/60">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#C4622D]" />
                          <span>
                            {new Date(session.date).toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#C4622D]" />
                          <span>{session.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#C4622D]" />
                          <span>{session.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#C4622D]" />
                          <span>Max {session.capacity} Makers</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-4 border-t border-[#DDD5C8] bg-white flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#8A9690] block">Workshop Fee</span>
                      <span className="font-serif text-2xl font-bold text-[#1E3A2F]">
                        {session.price > 0 ? `${session.price.toLocaleString()} ${session.currency}` : 'Free'}
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={seatsLeft <= 0}
                      onClick={() => setSelectedSession(session)}
                      className="bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all shadow-sm disabled:opacity-40"
                    >
                      {seatsLeft > 0 ? 'Reserve a Seat' : 'Full'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Seat Reservation Modal */}
      {selectedSession && (
        <div className="fixed inset-0 z-50 bg-[#1E3A2F]/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative animate-slide-up">
            <button
              type="button"
              onClick={() => setSelectedSession(null)}
              className="absolute top-4 right-4 text-[#8A9690] hover:text-[#1E3A2F] p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {bookingSuccess ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-14 h-14 text-[#2D5040] mx-auto" />
                <h3 className="font-serif text-2xl text-[#1E3A2F]">Seat Reserved!</h3>
                <p className="text-xs text-[#4A5D55]">
                  We&apos;ve reserved your spot for <strong>{selectedSession.name}</strong>. Our studio team will reach out to {attendeePhone} with preparation details.
                </p>
              </div>
            ) : (
              <div>
                <span className="eyebrow block mb-1">RESERVE YOUR SPOT</span>
                <h3 className="font-serif text-2xl text-[#1E3A2F] mb-1">{selectedSession.name}</h3>
                <p className="text-xs text-[#C4622D] font-semibold mb-4">
                  {new Date(selectedSession.date).toLocaleDateString()} &middot; {selectedSession.time} &middot; {selectedSession.price.toLocaleString()} ETB
                </p>

                <form onSubmit={handleBookSeat} className="space-y-3.5 text-xs">
                  <div>
                    <label className="font-bold text-[#4A5D55] uppercase block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={attendeeName}
                      onChange={(e) => setAttendeeName(e.target.value)}
                      placeholder="e.g. Tigist Alemayehu"
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#1E3A2F]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[#4A5D55] uppercase block mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={attendeePhone}
                      onChange={(e) => setAttendeePhone(e.target.value)}
                      placeholder="+251 91 234 5678"
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#1E3A2F]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[#4A5D55] uppercase block mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={attendeeEmail}
                      onChange={(e) => setAttendeeEmail(e.target.value)}
                      placeholder="tigist@example.com"
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 outline-none focus:border-[#1E3A2F]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] py-3 rounded-full font-semibold uppercase tracking-wider transition-all shadow-md"
                  >
                    Confirm Reservation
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
