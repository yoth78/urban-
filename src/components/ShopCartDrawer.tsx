'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { Product } from '@/data/mockData';
import {
  CheckCircle2,
  Gift,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';

export interface ShopCartItem {
  key: string;
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

interface ShopCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: ShopCartItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  reducedMotion?: boolean;
}

export default function ShopCartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  reducedMotion = false,
}: ShopCartDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'form' | 'done'>(
    'cart'
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRefId, setSubmittedRefId] = useState('');

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!isOpen || reducedMotion || !drawerRef.current) return;
    gsap.fromTo(
      drawerRef.current,
      { x: '100%' },
      { x: '0%', duration: 0.4, ease: 'power3.out' }
    );
  }, [isOpen, reducedMotion]);

  if (!isOpen) return null;

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMsg('Please enter your full name and phone number.');
      return;
    }
    setErrorMsg('');
    setSubmitting(true);

    try {
      const payload = {
        recipient: 'Shop Direct Order',
        budgetMax: subtotal,
        theme: 'Showroom Selection',
        items: items.map((i) => ({
          id: i.product.id,
          name: `${i.product.name} (${i.selectedColor}, ${i.selectedSize})`,
          brand: i.product.brand,
          price: i.product.price,
          quantity: i.quantity,
        })),
        totalAmount: subtotal,
        personalization: {
          wrapping: 'Signature Showroom Packaging',
          card: 'Urban Finds Atelier Card',
          ribbon: 'Forest Green',
          message: notes,
          fulfillment: 'delivery',
          deliveryAddress: 'Coordinate via phone',
        },
        customer: {
          name: customerName,
          phone: customerPhone,
          email: customerEmail,
          preferredDate: deliveryDate,
          notes,
        },
      };

      const res = await fetch('/api/gift-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit order request.');
      }

      setSubmittedRefId(data.request?.id || 'UF-SHOP');
      setCheckoutStep('done');
      onClearCart();
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Something went wrong.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E3A2F]/50 backdrop-blur-sm flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={drawerRef}
        className="w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl border-l border-[#DDD5C8] flex flex-col justify-between"
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-white border-b border-[#DDD5C8] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C4622D]" />
            <h3 className="font-serif text-2xl text-[#1E3A2F]">
              Shopping Bag ({totalCount})
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F7F3EE] text-[#1E3A2F] transition-colors"
            aria-label="Close shopping cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {checkoutStep === 'done' ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#ECF1EE] text-[#1E3A2F] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9 text-[#2D5040]" />
              </div>
              <span className="eyebrow block">ORDER INQUIRY RECEIVED</span>
              <h4 className="font-serif text-3xl text-[#1E3A2F]">
                Thank you, {customerName}!
              </h4>
              <p className="text-xs text-[#4A5D55] leading-relaxed max-w-xs mx-auto">
                Reference <span className="font-bold">{submittedRefId}</span> has
                been logged. Our Addis studio team will reach out to coordinate
                delivery and payment.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckoutStep('cart');
                  onClose();
                }}
                className="mt-4 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#EDE8E0] text-[#1E3A2F] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-6 h-6 text-[#8A9690]" />
              </div>
              <h4 className="font-serif text-2xl text-[#1E3A2F]">
                Your bag is empty
              </h4>
              <p className="text-xs text-[#8A9690] max-w-xs mx-auto leading-relaxed">
                Click any framed piece in the 3D showroom gallery to inspect
                details and add items to your bag.
              </p>
            </div>
          ) : checkoutStep === 'cart' ? (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="bg-white rounded-2xl border border-[#DDD5C8] p-3.5 flex gap-3.5 shadow-sm"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-xl bg-[#EDE8E0] shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#C4622D]">
                        {item.product.brand}
                      </div>
                      <div className="font-semibold text-sm text-[#1E3A2F] truncate">
                        {item.product.name}
                      </div>
                      <div className="text-[11px] text-[#8A9690] mt-0.5">
                        {item.selectedColor} &middot; {item.selectedSize}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center border border-[#DDD5C8] rounded-full bg-[#F7F3EE] px-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          className="w-6 h-6 flex items-center justify-center text-[#1E3A2F]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold px-2 text-[#1E3A2F]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          className="w-6 h-6 flex items-center justify-center text-[#1E3A2F]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-sm text-[#1E3A2F]">
                          {(item.product.price * item.quantity).toLocaleString()}{' '}
                          ETB
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="text-[#8A9690] hover:text-[#E74C3C] p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form
              id="shop-checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="space-y-4"
            >
              <button
                type="button"
                onClick={() => setCheckoutStep('cart')}
                className="text-xs font-semibold text-[#C4622D] hover:underline mb-2"
              >
                &larr; Back to Bag Items
              </button>

              <h4 className="font-serif text-2xl text-[#1E3A2F]">
                Complete Order Request
              </h4>
              <p className="text-xs text-[#4A5D55]">
                Urban Finds coordinates fulfillment directly with our local
                makers in Addis Ababa.
              </p>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#8A9690] block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Abebe Bikila"
                  className="w-full bg-white border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#8A9690] block mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+251 91 234 5678"
                  className="w-full bg-white border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#8A9690] block mb-1">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-white border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#8A9690] block mb-1">
                  Preferred Delivery / Pickup Date
                </label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full bg-white border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#8A9690] block mb-1">
                  Delivery Location / Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Bole / Kazanchis delivery address or special instructions..."
                  className="w-full bg-white border border-[#DDD5C8] rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                />
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && checkoutStep !== 'done' && (
          <div className="p-6 bg-white border-t border-[#DDD5C8] space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8A9690]">
                Estimated Subtotal
              </span>
              <span className="font-serif font-bold text-2xl text-[#1E3A2F]">
                {subtotal.toLocaleString()} ETB
              </span>
            </div>

            {checkoutStep === 'cart' ? (
              <>
                <button
                  type="button"
                  onClick={() => setCheckoutStep('form')}
                  className="w-full bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Proceed to Order Request</span>
                </button>
                <Link
                  href="/gift-builder"
                  onClick={onClose}
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#DDD5C8] hover:border-[#1E3A2F] text-[#1E3A2F] py-2.5 rounded-full text-xs font-semibold transition-all"
                >
                  <Gift className="w-3.5 h-3.5 text-[#C4622D]" />
                  <span>Turn into Custom Gift Box</span>
                </Link>
              </>
            ) : (
              <button
                type="submit"
                form="shop-checkout-form"
                disabled={submitting}
                className="w-full bg-[#C4622D] hover:bg-[#A3501E] text-white py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-md transition-all disabled:opacity-60"
              >
                {submitting ? 'Submitting Request...' : 'Submit Order Request'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
