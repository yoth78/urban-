'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Mail, Phone, Calendar, ArrowLeft, RefreshCw, CheckCircle2, Clock, PackageCheck } from 'lucide-react';

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filter, setFilter] = useState<string>('all');

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/gift-requests');
      const data = await res.json();
      if (data.success && Array.isArray(data.requests)) {
        setRequests(data.requests);
      }
    } catch (e) {
      // Local fallback
      try {
        const local = JSON.parse(localStorage.getItem('uf_gift_requests') || '[]');
        setRequests(local);
      } catch (err) {}
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateStatus = (id: number, newStatus: string) => {
    const updated = requests.map((r) => (r.id === id ? { ...r, status: newStatus } : r));
    setRequests(updated);
  };

  const filtered = requests.filter((r) => {
    if (filter === 'all') return true;
    return r.status === filter;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <Link href="/packages" className="text-xs font-semibold text-[#C4622D] hover:underline flex items-center gap-1 mb-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Seasonal Packages
          </Link>
          <h1 className="text-3xl font-serif text-[#1E3A2F]">Custom Gift Box Inquiries</h1>
          <p className="text-xs text-[#8A9690] mt-1">
            Review and coordinate fulfillment for custom gift requests submitted via the Gift Builder.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchRequests}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#DDD5C8] bg-white text-xs font-semibold hover:border-[#1E3A2F] transition-all"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6">
        {['all', 'new', 'contacted', 'confirmed', 'fulfilled'].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
              filter === st
                ? 'bg-[#1E3A2F] text-white shadow-sm'
                : 'bg-white text-[#4A5D55] border border-[#DDD5C8] hover:border-[#1E3A2F]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Requests List */}
      {loading ? (
        <div className="text-center py-20 text-[#8A9690] text-sm">
          Loading inquiries...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#DDD5C8] p-12 text-center max-w-md mx-auto">
          <div className="text-4xl mb-3">🎁</div>
          <h3 className="font-serif text-2xl text-[#1E3A2F] mb-1">No Inquiries Found</h3>
          <p className="text-xs text-[#8A9690] leading-relaxed mb-6">
            Inquiries submitted via the Build Your Own Gift Box flow will appear here for vendor coordination.
          </p>
          <Link
            href="/gift-builder"
            className="inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-5 py-2.5 rounded-full text-xs font-semibold shadow-sm transition-all"
          >
            Create Test Gift Box &rarr;
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {filtered.map((req) => (
            <div
              key={req.id || req.ref}
              className="bg-white rounded-3xl border border-[#DDD5C8] p-6 sm:p-8 shadow-sm space-y-5"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-[#DDD5C8]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold bg-[#F6EDE5] text-[#C4622D] px-2.5 py-1 rounded-md">
                      {req.ref || 'UF-GB'}
                    </span>
                    <h3 className="font-serif text-xl text-[#1E3A2F]">{req.customerName || 'Anonymous Customer'}</h3>
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-[#8A9690] mt-1.5">
                    {req.customerEmail && (
                      <span className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5" /> {req.customerEmail}
                      </span>
                    )}
                    {req.customerPhone && (
                      <span className="flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5" /> {req.customerPhone}
                      </span>
                    )}
                    {req.createdAt && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {new Date(req.createdAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs uppercase font-bold px-3 py-1 rounded-full ${
                      req.status === 'confirmed'
                        ? 'bg-[#E9F5EC] text-[#2A7A3B]'
                        : req.status === 'contacted'
                        ? 'bg-[#FFF5E0] text-[#B07800]'
                        : 'bg-[#F7F3EE] text-[#1E3A2F]'
                    }`}
                  >
                    {req.status || 'New'}
                  </span>
                </div>
              </div>

              {/* Box Details Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-[#8A9690] block">Recipient:</span>
                  <strong className="text-[#1E3A2F]">{req.recipient || '—'}</strong>
                </div>
                <div>
                  <span className="text-[#8A9690] block">Theme:</span>
                  <strong className="text-[#1E3A2F]">{req.theme || '—'}</strong>
                </div>
                <div>
                  <span className="text-[#8A9690] block">Packaging & Ribbon:</span>
                  <strong className="text-[#1E3A2F]">{req.wrapping || 'Classic Kraft'} ({req.ribbon || 'Green'})</strong>
                </div>
                <div>
                  <span className="text-[#8A9690] block">Fulfillment:</span>
                  <strong className="text-[#1E3A2F]">{req.fulfillment === 'pickup' ? 'Bole Studio Pickup' : 'Local Delivery'}</strong>
                </div>
              </div>

              {/* Note / Card Message */}
              {req.personalMessage && (
                <div className="bg-[#FAF7F2] border border-dashed border-[#DDD5C8] rounded-2xl p-4 text-xs">
                  <span className="font-bold text-[#1E3A2F] uppercase text-[10px] tracking-wider block mb-1">
                    Greeting Card Handwritten Note:
                  </span>
                  <p className="font-script text-2xl text-[#1E3A2F]">{req.personalMessage}</p>
                </div>
              )}

              {/* Items Table */}
              {Array.isArray(req.cart) && req.cart.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#C4622D] mb-2">
                    Selected Artisan Items ({req.cart.length})
                  </div>
                  <div className="divide-y divide-[#DDD5C8]/40 border-t border-b border-[#DDD5C8]/40">
                    {req.cart.map((item: any, idx: number) => (
                      <div key={idx} className="py-2 flex justify-between text-xs">
                        <span>
                          <strong>{item.name}</strong> <span className="text-[#8A9690]">(x{item.quantity} &middot; {item.brand})</span>
                        </span>
                        <strong className="font-serif">{(item.price * item.quantity).toLocaleString()} ETB</strong>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-center pt-2 text-sm font-bold text-[#1E3A2F]">
                    <span>Total Box Value:</span>
                    <span className="font-serif text-lg">{req.selectedTotal?.toLocaleString() || '0'} ETB</span>
                  </div>
                </div>
              )}

              {/* Status Update Actions */}
              <div className="pt-3 border-t border-[#DDD5C8] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#8A9690]">Change Status:</span>
                  {['new', 'contacted', 'confirmed', 'fulfilled'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => updateStatus(req.id, st)}
                      className={`text-xs px-2.5 py-1 rounded-md border ${
                        req.status === st
                          ? 'bg-[#1E3A2F] text-white border-[#1E3A2F]'
                          : 'bg-white text-[#4A5D55] border-[#DDD5C8] hover:bg-[#F7F3EE]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                {req.customerEmail && (
                  <a
                    href={`mailto:${req.customerEmail}?subject=Urban Finds Gift Box Inquiry ${req.ref || ''}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A2F] hover:text-[#C4622D]"
                  >
                    <Mail className="w-3.5 h-3.5" /> Email Customer &rarr;
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
