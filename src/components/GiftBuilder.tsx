'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import confetti from 'canvas-confetti';
import {
  RECIPIENTS,
  BUDGET_TIERS,
  THEMES,
  PRODUCTS,
  INSPIRATION_COLLECTIONS,
  WRAPPING_OPTIONS,
  CARD_OPTIONS,
  RIBBON_SWATCHES,
  Product,
  InspirationCollection,
} from '@/data/mockData';
import BudgetProgressBar from './BudgetProgressBar';

const GiftBox3D = dynamic(() => import('./GiftBox3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[360px] rounded-2xl bg-[#EDE8E0] animate-pulse flex items-center justify-center text-xs text-[#8A9690]">
      Assembling 3D Artisan Gift Box...
    </div>
  ),
});
import {
  Sparkles,
  Check,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Search,
  Gift,
  Heart,
  Truck,
  Store,
  Calendar,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  Send,
} from 'lucide-react';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface GiftBuilderProps {
  initialRecipient?: string;
  initialBudget?: number;
  initialTheme?: string;
  initialCollectionId?: string;
}

export default function GiftBuilder({
  initialRecipient,
  initialBudget,
  initialTheme,
  initialCollectionId,
}: GiftBuilderProps) {
  // Steps:
  // 1: Recipient ("I'm Shopping For...")
  // 2: Budget ("Set Your Budget")
  // 3: Theme ("Choose a Theme")
  // 4: Build ("Choose Products")
  // 5: Review ("Review Gift Box")
  // 6: Personalize ("Add-ons & Finishing Touches")
  // 7: Submit ("Submit Order Request")
  // 8: Success screen
  const [step, setStep] = useState<number>(1);

  // Selections
  const [selectedRecipient, setSelectedRecipient] = useState<string>(initialRecipient || '');
  const [budgetTierId, setBudgetTierId] = useState<string>('tier-2000');
  const [budgetMax, setBudgetMax] = useState<number | null>(initialBudget || 2000);
  const [customBudgetInput, setCustomBudgetInput] = useState<string>('');
  const [selectedTheme, setSelectedTheme] = useState<string>(initialTheme || '');
  const [customThemeInput, setCustomThemeInput] = useState<string>('');

  // Cart items in Gift Box
  const [cart, setCart] = useState<CartItem[]>([]);

  // Filters for Step 4
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showRecommendedOnly, setShowRecommendedOnly] = useState<boolean>(false);

  // Exceeded budget modal state
  const [exceededModal, setExceededModal] = useState<{
    open: boolean;
    productName: string;
    productPrice: number;
    difference: number;
  }>({ open: false, productName: '', productPrice: 0, difference: 0 });

  // Step 6 Personalization
  const [wrapping, setWrapping] = useState<string>('kraft');
  const [card, setCard] = useState<string>('letterpress');
  const [ribbon, setRibbon] = useState<string>('Forest Green');
  const [personalMessage, setPersonalMessage] = useState<string>('');
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [deliveryAddress, setDeliveryAddress] = useState<string>('');

  // Step 7 Inquiry form
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedInquiryId, setSubmittedInquiryId] = useState<string>('');

  // Pre-load from inspiration collection if provided
  useEffect(() => {
    if (initialCollectionId) {
      const col = INSPIRATION_COLLECTIONS.find((c) => c.id === initialCollectionId);
      if (col) {
        loadCollection(col);
      }
    }
  }, [initialCollectionId]);

  const loadCollection = (col: InspirationCollection) => {
    setSelectedRecipient(col.recipient);
    setSelectedTheme(col.theme);
    setBudgetMax(col.budget);
    setBudgetTierId('custom');
    
    // Add items
    const loadedItems: CartItem[] = col.itemIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => p !== undefined)
      .map((p) => ({ product: p, quantity: 1 }));
    setCart(loadedItems);
    setStep(4);
  };

  // Calculations
  const selectedTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cart]);

  const totalItemsCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const budgetRemaining = budgetMax !== null ? budgetMax - selectedTotal : null;

  // Budget Tier change
  const handleBudgetSelect = (tierId: string) => {
    setBudgetTierId(tierId);
    if (tierId === 'tier-500') setBudgetMax(500);
    else if (tierId === 'tier-1000') setBudgetMax(1000);
    else if (tierId === 'tier-2000') setBudgetMax(2000);
    else if (tierId === 'tier-5000') setBudgetMax(5000);
    else if (tierId === 'custom') {
      const parsed = parseFloat(customBudgetInput);
      setBudgetMax(parsed > 0 ? parsed : null);
    }
  };

  const handleCustomBudgetChange = (value: string) => {
    setCustomBudgetInput(value);
    const parsed = parseFloat(value);
    setBudgetMax(parsed > 0 ? parsed : null);
  };

  // Cart operations
  const addToCart = (product: Product) => {
    const existing = cart.find((i) => i.product.id === product.id);
    const itemPrice = product.price;

    if (budgetRemaining !== null && itemPrice > budgetRemaining) {
      setExceededModal({
        open: true,
        productName: product.name,
        productPrice: itemPrice,
        difference: itemPrice - Math.max(0, budgetRemaining),
      });
      return;
    }

    if (existing) {
      setCart(
        cart.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      );
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  };

  const updateQuantity = (productId: number, delta: number) => {
    const item = cart.find((i) => i.product.id === productId);
    if (!item) return;

    if (delta > 0 && budgetRemaining !== null && item.product.price > budgetRemaining) {
      setExceededModal({
        open: true,
        productName: item.product.name,
        productPrice: item.product.price,
        difference: item.product.price - Math.max(0, budgetRemaining),
      });
      return;
    }

    const nextQty = item.quantity + delta;
    if (nextQty <= 0) {
      removeFromCart(productId);
    } else {
      setCart(
        cart.map((i) =>
          i.product.id === productId ? { ...i, quantity: nextQty } : i
        )
      );
    }
  };

  const removeFromCart = (productId: number) => {
    setCart(cart.filter((i) => i.product.id !== productId));
  };

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // Category filter
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      // Recommended recipient filter
      if (showRecommendedOnly && selectedRecipient) {
        const matchesRecipient = p.tags.some((t) =>
          selectedRecipient.toLowerCase().includes(t.replace('for-', ''))
        );
        if (!matchesRecipient) return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [selectedCategory, showRecommendedOnly, selectedRecipient, searchQuery]);

  // Submit order request inquiry
  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const ref = 'UF-GB-' + Math.floor(100000 + Math.random() * 900000);

    const inquiryPayload = {
      ref,
      customerName,
      customerPhone,
      customerEmail,
      preferredDate,
      notes,
      recipient: selectedRecipient,
      theme: selectedTheme || customThemeInput,
      budgetTier: budgetTierId,
      budgetMax,
      selectedTotal,
      cart: cart.map((i) => ({
        id: i.product.id,
        name: i.product.name,
        brand: i.product.brand,
        price: i.product.price,
        quantity: i.quantity,
      })),
      wrapping,
      card,
      ribbon,
      personalMessage,
      fulfillment,
      deliveryAddress,
      createdAt: new Date().toISOString(),
    };

    try {
      await fetch('/api/gift-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiryPayload),
      });
    } catch (err) {
      // Fallback: save to local storage for offline admin view
      try {
        const existing = JSON.parse(localStorage.getItem('uf_gift_requests') || '[]');
        localStorage.setItem('uf_gift_requests', JSON.stringify([inquiryPayload, ...existing]));
      } catch (e) {}
    }

    setSubmittedInquiryId(ref);
    setIsSubmitting(false);
    setStep(8); // Success view

    // Trigger joyful confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#1E3A2F', '#C4622D', '#F8D580', '#A9DFBF'],
      });
    } catch (e) {}
  };

  const stepsLabels = [
    { num: 1, label: 'Recipient' },
    { num: 2, label: 'Budget' },
    { num: 3, label: 'Theme' },
    { num: 4, label: 'Build Box' },
    { num: 5, label: 'Review' },
    { num: 6, label: 'Personalize' },
    { num: 7, label: 'Request' },
  ];

  return (
    <div className="w-full">
      {/* Top Banner & Live Budget Tracker */}
      <section className="bg-[#1E3A2F] text-[#F7F3EE] pt-12 pb-10 px-4 sm:px-6 lg:px-8 border-b border-[#152A22] relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="eyebrow text-[#F8D580] tracking-[0.2em] mb-2 block">
              SEASONAL PACKAGES &middot; CUSTOM GIFT BUILDER
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-normal text-[#F7F3EE]">
              Build Your Own <span className="font-script text-4xl sm:text-6xl text-[#F8D580] lowercase italic">Gift Box</span>
            </h1>
            <p className="text-sm text-[#F7F3EE]/80 mt-2 leading-relaxed">
              Curate an authentic collection of handmade Ethiopian artisan wares, paired with bespoke packaging and a personalized message.
            </p>
          </div>

          {/* Stepper Navigation Pills */}
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap mb-8">
            {stepsLabels.map((s) => (
              <button
                key={s.num}
                type="button"
                onClick={() => setStep(s.num)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all ${
                  step === s.num
                    ? 'bg-[#F7F3EE] text-[#1E3A2F] font-bold shadow-md scale-105'
                    : step > s.num
                    ? 'bg-[#C4622D]/40 text-[#F7F3EE] hover:bg-[#C4622D]/60'
                    : 'bg-white/10 text-[#F7F3EE]/60 hover:bg-white/20'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    step === s.num
                      ? 'bg-[#1E3A2F] text-[#F7F3EE]'
                      : step > s.num
                      ? 'bg-[#C4622D] text-white'
                      : 'bg-white/20 text-[#F7F3EE]'
                  }`}
                >
                  {step > s.num ? '✓' : s.num}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
            ))}
          </div>

          {/* Live Progress Bar Widget */}
          <BudgetProgressBar
            budget={budgetMax}
            budgetLabel={budgetTierId === 'custom' ? 'Custom Budget' : `${budgetMax?.toLocaleString()} ETB`}
            selectedTotal={selectedTotal}
            itemCount={totalItemsCount}
          />
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* ================= STEP 1: I'M SHOPPING FOR... ================= */}
        {step === 1 && (
          <div className="animate-fade-in">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="eyebrow block mb-1">STEP 1 OF 6</span>
              <h2 className="text-3xl font-serif text-[#1E3A2F]">Who are you shopping for?</h2>
              <p className="text-sm text-[#4A5D55] mt-2">
                Selecting a recipient helps us tailor personalized gift recommendations while still letting you customize every item.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {RECIPIENTS.map((rec) => {
                const isSelected = selectedRecipient === rec.label;
                return (
                  <div
                    key={rec.id}
                    onClick={() => setSelectedRecipient(rec.label)}
                    className={`cursor-pointer rounded-2xl p-5 border-2 transition-all duration-200 flex flex-col justify-between relative group ${
                      isSelected
                        ? 'border-[#1E3A2F] bg-[#ECF1EE] shadow-md scale-[1.02]'
                        : 'border-[#DDD5C8] bg-white hover:border-[#2D5040] hover:shadow-md'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#1E3A2F] text-white flex items-center justify-center text-xs font-bold">
                        ✓
                      </div>
                    )}
                    <div>
                      <div className="text-3xl mb-3">{rec.icon}</div>
                      <h4 className="font-semibold text-base text-[#1E3A2F] mb-1">{rec.label}</h4>
                      <p className="text-xs text-[#8A9690] leading-relaxed">{rec.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between items-center border-t border-[#DDD5C8] pt-6">
              <button
                type="button"
                onClick={() => {
                  setSelectedRecipient('Browse for Anyone');
                  setStep(2);
                }}
                className="text-sm font-medium text-[#4A5D55] hover:text-[#C4622D] underline underline-offset-4"
              >
                Skip &middot; Browse for Anyone &rarr;
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-6 py-3 rounded-full text-sm font-semibold shadow-md transition-all duration-200"
              >
                <span>Next: Set Budget</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 2: SET YOUR BUDGET ================= */}
        {step === 2 && (
          <div className="animate-fade-in">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="eyebrow block mb-1">STEP 2 OF 6</span>
              <h2 className="text-3xl font-serif text-[#1E3A2F]">Set Your Budget</h2>
              <p className="text-sm text-[#4A5D55] mt-2">
                Choose how much you want to spend. The live progress bar will track your selections as you add handcrafted artisan items.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
              {BUDGET_TIERS.map((tier) => {
                const isSelected = budgetTierId === tier.id;
                return (
                  <div
                    key={tier.id}
                    onClick={() => handleBudgetSelect(tier.id)}
                    className={`cursor-pointer rounded-2xl p-6 border-2 transition-all duration-200 flex flex-col justify-between relative ${
                      isSelected
                        ? 'border-[#1E3A2F] bg-[#ECF1EE] shadow-md scale-[1.02]'
                        : 'border-[#DDD5C8] bg-white hover:border-[#2D5040] hover:shadow-md'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-4 right-4 w-5 h-5 rounded-full bg-[#1E3A2F] text-white flex items-center justify-center text-xs font-bold">
                        ✓
                      </div>
                    )}
                    <div>
                      <div className="text-2xl mb-2 font-serif font-bold text-[#1E3A2F]">
                        {tier.label}
                      </div>
                      <p className="text-xs text-[#8A9690] leading-relaxed mb-4">{tier.description}</p>
                    </div>
                    {tier.max && (
                      <div className="text-xs font-semibold text-[#1E3A2F] bg-white/60 py-1 px-3 rounded-md inline-block self-start">
                        Up to {tier.max.toLocaleString()} ETB
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Custom Budget Input */}
            {budgetTierId === 'custom' && (
              <div className="max-w-md mx-auto bg-white border border-[#DDD5C8] p-5 rounded-2xl shadow-sm mb-10 flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4A5D55]">
                  Enter Amount:
                </span>
                <input
                  type="number"
                  placeholder="e.g. 3500"
                  min="100"
                  step="50"
                  value={customBudgetInput}
                  onChange={(e) => handleCustomBudgetChange(e.target.value)}
                  className="flex-1 font-serif text-xl font-bold text-[#1E3A2F] bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-4 py-2 outline-none focus:border-[#1E3A2F]"
                />
                <span className="font-bold text-sm text-[#1E3A2F]">ETB</span>
              </div>
            )}

            <div className="flex justify-between items-center border-t border-[#DDD5C8] pt-6">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A5D55] hover:text-[#1E3A2F]"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Recipient
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-6 py-3 rounded-full text-sm font-semibold shadow-md transition-all duration-200"
              >
                <span>Next: Choose Theme</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3: CHOOSE A THEME (OPTIONAL) ================= */}
        {step === 3 && (
          <div className="animate-fade-in">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="eyebrow block mb-1">STEP 3 OF 6 (OPTIONAL)</span>
              <h2 className="text-3xl font-serif text-[#1E3A2F]">Choose an Occasion or Theme</h2>
              <p className="text-sm text-[#4A5D55] mt-2">
                Pick a special occasion to help us guide greeting messages and packaging accents, or skip directly to browsing.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto mb-8">
              {THEMES.map((theme) => {
                const isSelected = selectedTheme === theme.name;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setSelectedTheme(theme.name)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#1E3A2F] text-white border-[#1E3A2F] shadow-md scale-105'
                        : 'bg-white text-[#4A5D55] border-[#DDD5C8] hover:border-[#1E3A2F] hover:text-[#1E3A2F]'
                    }`}
                  >
                    <span>{theme.icon}</span>
                    <span>{theme.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Custom Theme Option */}
            <div className="max-w-md mx-auto mb-10 text-center">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#8A9690] block mb-2">
                Or describe your own vibe
              </label>
              <input
                type="text"
                placeholder="e.g. Ethiopian New Year, Peaceful Retreat, Congratulations..."
                value={customThemeInput}
                onChange={(e) => setCustomThemeInput(e.target.value)}
                className="w-full bg-white border border-[#DDD5C8] rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#1E3A2F]"
              />
            </div>

            <div className="flex justify-between items-center border-t border-[#DDD5C8] pt-6">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A5D55] hover:text-[#1E3A2F]"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Budget
              </button>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTheme('');
                    setCustomThemeInput('');
                    setStep(4);
                  }}
                  className="px-5 py-2.5 rounded-full text-xs font-medium text-[#4A5D55] hover:bg-[#EDE8E0]"
                >
                  Skip Theme
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-6 py-3 rounded-full text-sm font-semibold shadow-md transition-all duration-200"
                >
                  <span>Build the Gift Box</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 4: BUILD THE GIFT BOX ================= */}
        {step === 4 && (
          <div className="animate-fade-in">
            {/* Header row */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <span className="eyebrow block mb-1">STEP 4 OF 6 &middot; CHOOSE ITEMS</span>
                <h2 className="text-3xl font-serif text-[#1E3A2F]">Handpick Artisan Products</h2>
                <p className="text-xs sm:text-sm text-[#4A5D55] mt-1">
                  {selectedRecipient && <span>Shopping for <strong>{selectedRecipient}</strong>. </span>}
                  Items that exceed your remaining budget are indicated with a friendly reminder.
                </p>
              </div>

              {/* View Box / Review button */}
              <button
                type="button"
                onClick={() => setStep(5)}
                className="inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-5 py-2.5 rounded-full text-xs font-semibold shadow-md transition-all self-start md:self-auto"
              >
                <span>Review Gift Box ({totalItemsCount})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-white rounded-2xl border border-[#DDD5C8] p-4 mb-8 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                
                {/* Search */}
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A9690]" />
                  <input
                    type="text"
                    placeholder="Search maker, coffee, candle, scarf..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl pl-9 pr-4 py-2 text-xs outline-none focus:border-[#1E3A2F]"
                  />
                </div>

                {/* Recipient toggle */}
                {selectedRecipient && (
                  <button
                    type="button"
                    onClick={() => setShowRecommendedOnly(!showRecommendedOnly)}
                    className={`text-xs px-3.5 py-2 rounded-full border transition-all ${
                      showRecommendedOnly
                        ? 'bg-[#1E3A2F] text-white border-[#1E3A2F] font-semibold'
                        : 'bg-white text-[#4A5D55] border-[#DDD5C8] hover:border-[#1E3A2F]'
                    }`}
                  >
                    ✨ Filter: Best for {selectedRecipient}
                  </button>
                )}
              </div>

              {/* Category chips */}
              <div className="flex gap-2 overflow-x-auto pb-1 text-xs">
                {['all', 'Skincare & Wellness', 'Ceramics & Pottery', 'Textiles & Weaving', 'Candles & Fragrance', 'Coffee & Treats', 'Leather Goods', 'Paper & Stationery'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-full font-medium transition-all ${
                      selectedCategory === cat
                        ? 'bg-[#1E3A2F] text-white shadow-sm'
                        : 'bg-[#F7F3EE] text-[#4A5D55] hover:bg-[#EDE8E0]'
                    }`}
                  >
                    {cat === 'all' ? 'All Collections' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              {filteredProducts.map((product) => {
                const inCartItem = cart.find((i) => i.product.id === product.id);
                const isOverBudget = budgetRemaining !== null && product.price > budgetRemaining;

                return (
                  <div
                    key={product.id}
                    className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col justify-between group relative ${
                      inCartItem
                        ? 'border-[#1E3A2F] ring-2 ring-[#1E3A2F]/20 shadow-md'
                        : isOverBudget
                        ? 'border-[#DDD5C8] opacity-70 hover:opacity-100'
                        : 'border-[#DDD5C8] hover:border-[#1E3A2F] hover:shadow-lg'
                    }`}
                  >
                    {/* In-box badge */}
                    {inCartItem && (
                      <div className="absolute top-2.5 left-2.5 z-10 bg-[#1E3A2F] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                        <Check className="w-3 h-3" /> In Box ({inCartItem.quantity})
                      </div>
                    )}

                    {/* Image */}
                    <div className="relative aspect-square w-full bg-[#EDE8E0] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>

                    {/* Body */}
                    <div className="p-4 flex flex-col justify-between flex-1">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#C4622D] mb-1">
                          {product.brand}
                        </div>
                        <h4 className="font-semibold text-sm text-[#1E3A2F] line-clamp-1 mb-1 group-hover:text-[#C4622D] transition-colors">
                          {product.name}
                        </h4>
                        <p className="text-xs text-[#8A9690] line-clamp-2 leading-relaxed mb-3">
                          {product.description}
                        </p>
                      </div>

                      {/* Price and Add button */}
                      <div className="pt-3 border-t border-[#DDD5C8]/40 flex items-center justify-between">
                        <span className="font-serif font-bold text-base text-[#1E3A2F]">
                          {product.price.toLocaleString()} ETB
                        </span>

                        <button
                          type="button"
                          onClick={() => addToCart(product)}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                            inCartItem
                              ? 'bg-[#1E3A2F] text-white hover:bg-[#C4622D]'
                              : isOverBudget
                              ? 'bg-[#EDE8E0] text-[#8A9690] hover:bg-[#DDD5C8]'
                              : 'bg-[#1E3A2F] text-[#F7F3EE] hover:bg-[#C4622D] shadow-sm'
                          }`}
                        >
                          <Plus className="w-3 h-3" />
                          <span>{inCartItem ? `Add More (${inCartItem.quantity})` : 'Add to Box'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Nav */}
            <div className="flex justify-between items-center border-t border-[#DDD5C8] pt-6">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A5D55] hover:text-[#1E3A2F]"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Theme
              </button>
              <button
                type="button"
                onClick={() => setStep(5)}
                className="inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-6 py-3 rounded-full text-sm font-semibold shadow-md transition-all duration-200"
              >
                <span>Review Gift Box ({totalItemsCount} items)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 5: REVIEW YOUR GIFT BOX ================= */}
        {step === 5 && (
          <div className="animate-fade-in">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="eyebrow block mb-1">STEP 5 OF 6 &middot; REVIEW</span>
              <h2 className="text-3xl font-serif text-[#1E3A2F]">Review Your Gift Box</h2>
              <p className="text-sm text-[#4A5D55] mt-2">
                Double-check your artisan selections, adjust quantities, or add more items before personalizing.
              </p>
            </div>

            {cart.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#DDD5C8] p-12 text-center max-w-md mx-auto shadow-sm">
                <div className="w-16 h-16 rounded-full bg-[#ECF1EE] text-[#1E3A2F] flex items-center justify-center text-3xl mx-auto mb-4">
                  🎁
                </div>
                <h3 className="font-serif text-2xl text-[#1E3A2F] mb-2">Your gift box is empty</h3>
                <p className="text-xs text-[#8A9690] leading-relaxed mb-6">
                  Browse our curated makers to select hand-crafted skincare, scarves, ceramics, and specialty coffees.
                </p>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-6 py-3 rounded-full text-xs font-semibold shadow-sm transition-all"
                >
                  Browse Products
                </button>
              </div>
            ) : (
              <div>
                {/* 3D Box Preview Banner in Step 5 */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A2F] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#C4622D]" />
                      Interactive 3D Gift Box
                    </span>
                    <span className="text-xs text-[#8A9690]">
                      Rotate 360° to preview your assembled box
                    </span>
                  </div>
                  <GiftBox3D
                    ribbonColor={ribbon}
                    itemCount={totalItemsCount}
                    hasGreetingCard={Boolean(personalMessage.trim())}
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                {/* Items list */}
                <div className="lg:col-span-2 bg-white rounded-3xl border border-[#DDD5C8] p-6 shadow-sm space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-[#DDD5C8]">
                    <h4 className="font-serif text-xl text-[#1E3A2F]">Box Items ({totalItemsCount})</h4>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="text-xs font-semibold text-[#C4622D] hover:underline"
                    >
                      + Continue Shopping
                    </button>
                  </div>

                  <div className="divide-y divide-[#DDD5C8]/50">
                    {cart.map((item) => (
                      <div key={item.product.id} className="py-4 flex items-center gap-4">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded-xl border border-[#DDD5C8] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-[#C4622D]">
                            {item.product.brand}
                          </div>
                          <div className="font-semibold text-sm text-[#1E3A2F] truncate">
                            {item.product.name}
                          </div>
                          <div className="text-xs text-[#8A9690]">
                            {item.product.price.toLocaleString()} ETB each
                          </div>
                        </div>

                        {/* Quantity Stepper */}
                        <div className="flex items-center border border-[#DDD5C8] rounded-full bg-[#F7F3EE] p-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, -1)}
                            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white text-[#1E3A2F] transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-[#1E3A2F]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, 1)}
                            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white text-[#1E3A2F] transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="font-serif font-bold text-base text-[#1E3A2F] w-24 text-right">
                          {(item.product.price * item.quantity).toLocaleString()} ETB
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-[#8A9690] hover:text-[#E74C3C] p-2 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Financial Summary Card */}
                <div className="bg-[#EDE8E0] rounded-3xl border border-[#DDD5C8] p-6 h-fit space-y-4">
                  <h4 className="font-serif text-xl text-[#1E3A2F]">Order Summary</h4>

                  <div className="space-y-2.5 text-xs text-[#4A5D55] border-b border-[#DDD5C8] pb-4">
                    <div className="flex justify-between">
                      <span>Products Selected:</span>
                      <span className="font-semibold">{selectedTotal.toLocaleString()} ETB</span>
                    </div>
                    {budgetMax !== null && (
                      <>
                        <div className="flex justify-between">
                          <span>Target Budget:</span>
                          <span className="font-semibold">{budgetMax.toLocaleString()} ETB</span>
                        </div>
                        <div className="flex justify-between font-bold">
                          <span>
                            {budgetRemaining !== null && budgetRemaining >= 0
                              ? 'Remaining Budget:'
                              : 'Amount Over Budget:'}
                          </span>
                          <span
                            className={
                              budgetRemaining !== null && budgetRemaining < 0
                                ? 'text-[#E74C3C]'
                                : 'text-[#2D5040]'
                            }
                          >
                            {budgetRemaining !== null
                              ? `${Math.abs(budgetRemaining).toLocaleString()} ETB`
                              : 'Flexible'}
                          </span>
                        </div>
                      </>
                    )}
                    <div className="flex justify-between text-[#8A9690]">
                      <span>Complimentary Gift Packaging:</span>
                      <span className="text-[#2D5040] font-semibold">Included</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <span className="font-serif text-lg text-[#1E3A2F] font-bold">Total Estimate:</span>
                    <span className="font-serif text-2xl text-[#1E3A2F] font-bold">
                      {selectedTotal.toLocaleString()} ETB
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(6)}
                    className="w-full bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>Proceed to Personalize</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="w-full bg-white text-[#1E3A2F] hover:bg-[#F7F3EE] py-2.5 rounded-full text-xs font-semibold border border-[#DDD5C8] transition-all"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          )}
          </div>
        )}

        {/* ================= STEP 6: PERSONALIZE YOUR GIFT ================= */}
        {step === 6 && (
          <div className="animate-fade-in space-y-10">
            <div className="text-center max-w-xl mx-auto">
              <span className="eyebrow block mb-1">STEP 6 OF 6 &middot; FINISHING TOUCHES</span>
              <h2 className="text-3xl font-serif text-[#1E3A2F]">Personalize Your Gift</h2>
              <p className="text-sm text-[#4A5D55] mt-2">
                Choose bespoke packaging, complimentary card styling, ribbon color, and draft your handwritten note.
              </p>
            </div>

            {/* 1. Gift Wrapping */}
            <div>
              <h3 className="font-serif text-xl text-[#1E3A2F] mb-4">1. Select Gift Packaging</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {WRAPPING_OPTIONS.map((opt) => (
                  <div
                    key={opt.id}
                    onClick={() => setWrapping(opt.id)}
                    className={`cursor-pointer rounded-2xl p-5 border-2 transition-all flex flex-col justify-between ${
                      wrapping === opt.id
                        ? 'border-[#1E3A2F] bg-[#ECF1EE] shadow-md scale-[1.02]'
                        : 'border-[#DDD5C8] bg-white hover:border-[#1E3A2F]'
                    }`}
                  >
                    <div>
                      <div className="text-3xl mb-2">{opt.icon}</div>
                      <div className="font-semibold text-sm text-[#1E3A2F]">{opt.name}</div>
                      <p className="text-xs text-[#8A9690] mt-1 leading-relaxed">{opt.desc}</p>
                    </div>
                    <div className="mt-3 text-[10px] font-bold text-[#C4622D] uppercase tracking-wider">
                      {opt.badge}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Greeting Card & Live Handwriting Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div>
                <h3 className="font-serif text-xl text-[#1E3A2F] mb-4">2. Choose Card & Note</h3>
                
                {/* Card styles */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {CARD_OPTIONS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCard(c.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        card === c.id
                          ? 'border-[#1E3A2F] bg-[#ECF1EE] font-semibold text-[#1E3A2F]'
                          : 'border-[#DDD5C8] bg-white text-[#4A5D55] hover:border-[#1E3A2F]'
                      }`}
                    >
                      <div className="text-lg">{c.icon}</div>
                      <div className="text-xs mt-1">{c.name}</div>
                    </button>
                  ))}
                </div>

                {/* Ribbon Swatches */}
                <div className="mb-6">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#8A9690] block mb-2">
                    3. Ribbon Accent
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {RIBBON_SWATCHES.map((swatch) => (
                      <button
                        key={swatch.name}
                        type="button"
                        onClick={() => setRibbon(swatch.name)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs transition-all ${
                          ribbon === swatch.name
                            ? 'border-[#1E3A2F] bg-white font-bold shadow-sm'
                            : 'border-[#DDD5C8] bg-white/60 text-[#4A5D55]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/10"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span>{swatch.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Note textarea */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#8A9690] block mb-2">
                    Personalized Message (Hand-Transcribed)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Write your heartfelt note here... We will transcribe this by hand onto your selected card."
                    value={personalMessage}
                    onChange={(e) => setPersonalMessage(e.target.value)}
                    className="w-full bg-white border border-[#DDD5C8] rounded-xl p-3 text-xs outline-none focus:border-[#1E3A2F] shadow-sm leading-relaxed"
                  />
                </div>
              </div>

              {/* Live 3D Box & Card Preview */}
              <div className="space-y-4">
                <div>
                  <span className="eyebrow block mb-2">LIVE 3D BOX WITH {ribbon.toUpperCase()} RIBBON</span>
                  <GiftBox3D
                    ribbonColor={ribbon}
                    itemCount={totalItemsCount}
                    hasGreetingCard={Boolean(personalMessage.trim())}
                  />
                </div>

                <div>
                  <span className="eyebrow block mb-2">LIVE HANDWRITTEN CARD PREVIEW</span>
                  <div className="bg-[#FAF7F2] border-2 border-dashed border-[#DDD5C8] rounded-3xl p-6 shadow-inner min-h-[180px] flex flex-col justify-between relative">
                    <div className="flex justify-between items-center border-b border-[#DDD5C8] pb-3 text-xs text-[#8A9690]">
                      <span className="font-bold tracking-widest text-[#1E3A2F] uppercase text-[10px]">
                        Urban Finds &middot; Handwritten Letter
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: RIBBON_SWATCHES.find(r=>r.name===ribbon)?.hex || '#1E3A2F' }}></span>
                        {ribbon} Ribbon
                      </span>
                    </div>

                    <div className="my-4 font-script text-3xl sm:text-4xl text-[#152A22] leading-relaxed">
                      {personalMessage.trim() || 'Your personalized handwritten message will appear here...'}
                    </div>

                    <div className="text-right text-[11px] text-[#8A9690] italic font-serif">
                      With warmth from Addis Ababa
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Fulfillment Choice */}
            <div className="bg-white rounded-3xl border border-[#DDD5C8] p-6">
              <h3 className="font-serif text-xl text-[#1E3A2F] mb-4">4. Delivery or Studio Pickup</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div
                  onClick={() => setFulfillment('pickup')}
                  className={`cursor-pointer rounded-2xl p-5 border-2 transition-all flex items-start gap-3 ${
                    fulfillment === 'pickup'
                      ? 'border-[#1E3A2F] bg-[#ECF1EE]'
                      : 'border-[#DDD5C8] bg-white hover:border-[#1E3A2F]'
                  }`}
                >
                  <Store className="w-6 h-6 text-[#1E3A2F] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-sm text-[#1E3A2F]">Bole Studio Pickup (Complimentary)</div>
                    <p className="text-xs text-[#8A9690] mt-1">Collect from our Bole studio in Addis Ababa.</p>
                  </div>
                </div>

                <div
                  onClick={() => setFulfillment('delivery')}
                  className={`cursor-pointer rounded-2xl p-5 border-2 transition-all flex items-start gap-3 ${
                    fulfillment === 'delivery'
                      ? 'border-[#1E3A2F] bg-[#ECF1EE]'
                      : 'border-[#DDD5C8] bg-white hover:border-[#1E3A2F]'
                  }`}
                >
                  <Truck className="w-6 h-6 text-[#1E3A2F] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-sm text-[#1E3A2F]">Addis Doorstep Delivery</div>
                    <p className="text-xs text-[#8A9690] mt-1">Delivered directly to you or your gift recipient in Addis.</p>
                  </div>
                </div>
              </div>

              {fulfillment === 'delivery' && (
                <div className="mt-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#8A9690] block mb-1">
                    Delivery Address & Landmark *
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Sub-city, neighborhood, nearby landmark, or recipient phone..."
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl p-3 text-xs outline-none focus:border-[#1E3A2F]"
                  />
                </div>
              )}
            </div>

            <div className="flex justify-between items-center border-t border-[#DDD5C8] pt-6">
              <button
                type="button"
                onClick={() => setStep(5)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A5D55] hover:text-[#1E3A2F]"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Review
              </button>
              <button
                type="button"
                onClick={() => setStep(7)}
                className="inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-6 py-3 rounded-full text-sm font-semibold shadow-md transition-all duration-200"
              >
                <span>Next: Submit Order Request</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 7: SUBMIT AN ORDER REQUEST ================= */}
        {step === 7 && (
          <div className="animate-fade-in">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="eyebrow block mb-1">STEP 7 OF 7 &middot; INQUIRY</span>
              <h2 className="text-3xl font-serif text-[#1E3A2F]">Submit Your Order Request</h2>
              <p className="text-sm text-[#4A5D55] mt-2">
                Instead of automated online checkout, our gifting team coordinates directly with each participating maker to assemble your box. We confirm availability and timing within 24 hours.
              </p>
            </div>

            <form onSubmit={handleSubmitInquiry} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Form inputs */}
              <div className="lg:col-span-2 bg-white rounded-3xl border border-[#DDD5C8] p-8 shadow-sm space-y-5">
                <h4 className="font-serif text-xl text-[#1E3A2F] pb-3 border-b border-[#DDD5C8]">
                  Your Contact Information
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#4A5D55] block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Saron Tadesse"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#4A5D55] block mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +251 91 123 4567"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#4A5D55] block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. saron@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#4A5D55] block mb-1">
                      Preferred Delivery or Pickup Date
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#4A5D55] block mb-1">
                    Notes or Special Requests
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Specific delivery timing, custom branding, dietary allergies, etc..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-[#F7F3EE] border border-[#DDD5C8] rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#1E3A2F]"
                  />
                </div>
              </div>

              {/* Overview & Submit CTA */}
              <div className="bg-[#EDE8E0] rounded-3xl border border-[#DDD5C8] p-6 flex flex-col justify-between">
                <div>
                  <h4 className="font-serif text-xl text-[#1E3A2F] mb-4">Request Overview</h4>
                  
                  <div className="text-xs space-y-2.5 text-[#4A5D55] pb-4 border-b border-[#DDD5C8]">
                    <div className="flex justify-between">
                      <span>Recipient:</span>
                      <strong className="text-[#1E3A2F]">{selectedRecipient || 'Not specified'}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Occasion / Theme:</span>
                      <strong className="text-[#1E3A2F]">{selectedTheme || customThemeInput || 'General'}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Packaging:</span>
                      <strong className="text-[#1E3A2F]">{WRAPPING_OPTIONS.find(w=>w.id===wrapping)?.name}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Ribbon:</span>
                      <strong className="text-[#1E3A2F]">{ribbon}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Fulfillment:</span>
                      <strong className="text-[#1E3A2F]">{fulfillment === 'pickup' ? 'Bole Pickup' : 'Delivery'}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Selected Items:</span>
                      <strong className="text-[#1E3A2F]">{totalItemsCount} items</strong>
                    </div>
                  </div>

                  <div className="py-4">
                    <div className="text-xs text-[#8A9690] uppercase font-bold tracking-wider">Estimated Total</div>
                    <div className="font-serif text-3xl font-bold text-[#1E3A2F]">
                      {selectedTotal.toLocaleString()} ETB
                    </div>
                    <p className="text-[11px] text-[#8A9690] mt-1">
                      No payment is taken online. Confirmation and payment details will be coordinated directly.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#DDD5C8] space-y-2">
                  <button
                    type="submit"
                    disabled={isSubmitting || cart.length === 0}
                    className="w-full bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] py-4 rounded-full text-sm font-semibold uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Submitting...' : 'Request My Gift Box 🎁'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(6)}
                    className="w-full text-xs text-[#4A5D55] hover:text-[#1E3A2F] py-2 text-center"
                  >
                    &larr; Back to Personalize
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* ================= STEP 8: CONFIRMATION SCREEN ================= */}
        {step === 8 && (
          <div className="animate-fade-in text-center max-w-xl mx-auto py-8">
            <div className="w-20 h-20 rounded-full bg-[#ECF1EE] text-[#1E3A2F] flex items-center justify-center text-4xl mx-auto mb-6 shadow-sm">
              🎁
            </div>
            <span className="eyebrow block mb-2">INQUIRY CONFIRMED</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#1E3A2F] mb-3">
              Your Gift Box Request is in Motion!
            </h2>
            <p className="text-sm text-[#4A5D55] leading-relaxed mb-6">
              Thank you, <strong>{customerName}</strong>. We have logged your request under reference code{' '}
              <strong className="text-[#C4622D] font-mono">{submittedInquiryId}</strong>. Our concierge is coordinating directly with each artisan to prepare your gift box.
            </p>

            <div className="bg-white rounded-3xl border border-[#DDD5C8] p-6 text-left shadow-sm mb-8 space-y-3 text-xs">
              <div className="flex justify-between border-b border-[#DDD5C8] pb-2 font-semibold text-[#1E3A2F]">
                <span>Total Estimated Value:</span>
                <span className="font-serif text-base">{selectedTotal.toLocaleString()} ETB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8A9690]">Customer:</span>
                <span className="font-medium">{customerName} ({customerPhone})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8A9690]">Recipient:</span>
                <span className="font-medium">{selectedRecipient || 'Not specified'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8A9690]">Occasion / Theme:</span>
                <span className="font-medium">{selectedTheme || customThemeInput || 'General'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8A9690]">Fulfillment:</span>
                <span className="font-medium">{fulfillment === 'pickup' ? 'Bole Studio Pickup' : `Delivery to: ${deliveryAddress}`}</span>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setCart([]);
                  setStep(1);
                }}
                className="inline-flex items-center gap-2 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-6 py-3 rounded-full text-xs font-semibold shadow-md transition-all"
              >
                <RotateCcw className="w-4 h-4" /> Build Another Box
              </button>
            </div>
          </div>
        )}

      </div>

      {/* ================= EXCEEDED BUDGET FRIENDLY MODAL ================= */}
      {exceededModal.open && (
        <div className="fixed inset-0 z-50 bg-[#1E3A2F]/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 text-center shadow-2xl border-t-4 border-[#C4622D] animate-slide-up">
            <div className="w-12 h-12 rounded-full bg-[#F6EDE5] text-[#C4622D] flex items-center justify-center mx-auto mb-4 text-2xl">
              ✨
            </div>
            <h3 className="font-serif text-2xl text-[#1E3A2F] mb-2">Budget Notice</h3>
            <p className="text-xs sm:text-sm text-[#4A5D55] leading-relaxed mb-6">
              <strong>{exceededModal.productName}</strong> is{' '}
              <strong>{exceededModal.productPrice.toLocaleString()} ETB</strong>, which exceeds your remaining budget by{' '}
              <strong className="text-[#C4622D]">{exceededModal.difference.toLocaleString()} ETB</strong>.
              <br /><br />
              This item exceeds your remaining budget. You can increase your budget or choose another product.
            </p>

            <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
              <button
                type="button"
                onClick={() => {
                  setExceededModal({ ...exceededModal, open: false });
                  setStep(2); // Go to step 2 to increase budget
                }}
                className="bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-5 py-2.5 rounded-full text-xs font-semibold shadow-sm transition-all"
              >
                Increase Budget
              </button>
              <button
                type="button"
                onClick={() => setExceededModal({ ...exceededModal, open: false })}
                className="bg-[#F7F3EE] text-[#4A5D55] hover:bg-[#EDE8E0] px-5 py-2.5 rounded-full text-xs font-semibold border border-[#DDD5C8] transition-all"
              >
                Choose Another Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
