'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { Product } from '@/data/mockData';
import {
  ArrowLeft,
  Check,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';

export interface ProductOptions {
  colors: { name: string; hex: string }[];
  sizes: string[];
}

export function getProductOptions(product: Product): ProductOptions {
  switch (product.category) {
    case 'Ceramics & Pottery':
      return {
        colors: [
          { name: 'Raw Terracotta', hex: '#B85D3B' },
          { name: 'Cream Matte Glaze', hex: '#EAE3D5' },
          { name: 'Charcoal Clay', hex: '#2F2E2C' },
        ],
        sizes: ['Standard', 'Studio Set (2x)'],
      };
    case 'Textiles & Weaving':
      return {
        colors: [
          { name: 'Natural Cotton & Gold', hex: '#F3EDE2' },
          { name: 'Forest Tibeb', hex: '#1E3A2F' },
          { name: 'Terracotta Border', hex: '#C4622D' },
        ],
        sizes: ['Regular (180cm)', 'Oversized Shawl'],
      };
    case 'Leather Goods':
      return {
        colors: [
          { name: 'Cognac Tan', hex: '#8F4D28' },
          { name: 'Espresso Brown', hex: '#3E2723' },
          { name: 'Obsidian Black', hex: '#1C1C1C' },
        ],
        sizes: ['Compact', 'Classic'],
      };
    case 'Candles & Fragrance':
      return {
        colors: [
          { name: 'Amber Apothecary', hex: '#8C4A1D' },
          { name: 'Frosted Cream', hex: '#EFEAE2' },
        ],
        sizes: ['180g (40hr Burn)', '320g (70hr Burn)'],
      };
    case 'Coffee & Treats':
      return {
        colors: [
          { name: 'Whole Bean', hex: '#4A2C1D' },
          { name: 'Ceremony Fine Grind', hex: '#6F4E37' },
        ],
        sizes: ['250g Pouch', '500g Reserve'],
      };
    default:
      return {
        colors: [
          { name: 'Artisan Natural', hex: '#DFC8AB' },
          { name: 'Botanical Green', hex: '#1E3A2F' },
        ],
        sizes: ['Single Piece', 'Gift Edition'],
      };
  }
}

interface ShopProductDetailProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    quantity: number,
    selectedColor: string,
    selectedSize: string
  ) => void;
  reducedMotion?: boolean;
}

export default function ShopProductDetail({
  product,
  onClose,
  onAddToCart,
  reducedMotion = false,
}: ShopProductDetailProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const options = getProductOptions(product);
  const [selectedColor, setSelectedColor] = useState<string>(
    options.colors[0].name
  );
  const [selectedSize, setSelectedSize] = useState<string>(options.sizes[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

  // GSAP Smooth Entrance
  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: 'power2.out' }
      );
      gsap.fromTo(
        panelRef.current,
        { y: 36, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }
      );
      gsap.fromTo(
        imageRef.current,
        { scale: 1.08, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 0.75, ease: 'power3.out' }
      );
    });

    return () => ctx.revert();
  }, [product.id, reducedMotion]);

  const handleClose = () => {
    if (reducedMotion || !panelRef.current || !backdropRef.current) {
      onClose();
      return;
    }

    gsap.to(panelRef.current, {
      y: 24,
      opacity: 0,
      scale: 0.98,
      duration: 0.25,
      ease: 'power2.in',
    });
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: onClose,
    });
  };

  const handleAdd = () => {
    onAddToCart(product, quantity, selectedColor, selectedSize);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 bg-[#1E3A2F]/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === backdropRef.current) handleClose();
      }}
    >
      <div
        ref={panelRef}
        className="bg-[#FAF7F2] rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl border border-[#DDD5C8] my-auto"
      >
        {/* Top Editorial Bar */}
        <div className="px-6 py-4 bg-white border-b border-[#DDD5C8] flex items-center justify-between">
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1E3A2F] hover:text-[#C4622D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Shop Gallery</span>
          </button>

          <span className="text-[11px] font-bold uppercase tracking-widest text-[#8A9690]">
            {product.category}
          </span>
        </div>

        {/* Main Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Large Product Photography */}
          <div className="lg:col-span-6 bg-[#EDE8E0] relative aspect-square lg:aspect-auto lg:min-h-[520px] overflow-hidden">
            <img
              ref={imageRef}
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.isFeatured && (
              <div className="absolute top-4 left-4 bg-[#1E3A2F]/90 text-[#F8D580] text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full flex items-center gap-1.5 backdrop-blur-sm">
                <Sparkles className="w-3 h-3" />
                Best Seller
              </div>
            )}
          </div>

          {/* Product Details & Controls */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#C4622D] mb-2">
                {product.brand}
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1E3A2F] leading-tight mb-3">
                {product.name}
              </h2>
              <div className="font-serif font-bold text-2xl sm:text-3xl text-[#1E3A2F] mb-5">
                {product.price.toLocaleString()} {product.currency}
              </div>

              <p className="text-sm text-[#4A5D55] leading-relaxed mb-6 pb-6 border-b border-[#DDD5C8]">
                {product.description} Small-batch crafted in Ethiopia with authentic heritage techniques and natural local materials.
              </p>

              {/* Color / Finish Selection */}
              <div className="mb-5">
                <div className="flex justify-between text-xs mb-2">
                  <span className="font-bold uppercase tracking-wider text-[#8A9690]">
                    Finish / Color
                  </span>
                  <span className="font-semibold text-[#1E3A2F]">
                    {selectedColor}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {options.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs transition-all ${
                        selectedColor === c.name
                          ? 'border-[#1E3A2F] bg-white font-semibold text-[#1E3A2F] shadow-sm'
                          : 'border-[#DDD5C8] bg-white/60 text-[#4A5D55] hover:border-[#1E3A2F]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size / Edition Selection */}
              <div className="mb-6">
                <div className="text-xs font-bold uppercase tracking-wider text-[#8A9690] mb-2">
                  Size / Edition
                </div>
                <div className="flex flex-wrap gap-2">
                  {options.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-xl border text-xs font-medium transition-all ${
                        selectedSize === size
                          ? 'border-[#1E3A2F] bg-[#1E3A2F] text-white shadow-sm'
                          : 'border-[#DDD5C8] bg-white text-[#4A5D55] hover:border-[#1E3A2F]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-3 pt-4 border-t border-[#DDD5C8]">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Quantity Stepper */}
                <div className="inline-flex items-center justify-between border border-[#DDD5C8] rounded-full bg-white px-2 py-1.5 sm:w-36">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F7F3EE] text-[#1E3A2F] transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-bold text-[#1E3A2F] px-2">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F7F3EE] text-[#1E3A2F] transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-xs font-semibold uppercase tracking-wider transition-all shadow-md ${
                    addedFeedback
                      ? 'bg-[#2D5040] text-white'
                      : 'bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE]'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4 text-[#F8D580]" />
                      <span>
                        Added to Cart ({(product.price * quantity).toLocaleString()} ETB)
                      </span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-[#F8D580]" />
                      <span>
                        Add to Cart &middot; {(product.price * quantity).toLocaleString()} ETB
                      </span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <Link
                  href="/gift-builder"
                  className="flex-1 inline-flex items-center justify-center gap-2 border border-[#DDD5C8] bg-white hover:border-[#1E3A2F] text-[#1E3A2F] py-2.5 px-4 rounded-full text-xs font-semibold transition-all"
                >
                  <Gift className="w-3.5 h-3.5 text-[#C4622D]" />
                  <span>Open in Gift Box Builder</span>
                </Link>
                <button
                  type="button"
                  onClick={handleClose}
                  className="sm:w-auto px-5 py-2.5 rounded-full text-xs font-semibold text-[#4A5D55] hover:text-[#1E3A2F] transition-colors"
                >
                  Back to Shop
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
