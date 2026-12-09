'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { PRODUCTS, Product } from '@/data/mockData';
import ShopProductDetail from '@/components/ShopProductDetail';
import ShopCartDrawer, { ShopCartItem } from '@/components/ShopCartDrawer';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  LayoutGrid,
  MoveHorizontal,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';

const ShopGallery3D = dynamic(() => import('@/components/ShopGallery3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[66vh] min-h-[460px] max-h-[680px] bg-[#F4EFE6] flex flex-col items-center justify-center gap-3 text-[#1E3A2F]">
      <div className="w-8 h-8 border-2 border-[#1E3A2F] border-t-[#C4622D] rounded-full animate-spin" />
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A5D55]">
        Preparing 3D Exhibition Showroom...
      </span>
    </div>
  ),
});

type CollectionTab = 'all' | 'new-arrivals' | 'best-sellers';

const CATEGORIES = [
  'all',
  'Skincare & Wellness',
  'Ceramics & Pottery',
  'Textiles & Weaving',
  'Candles & Fragrance',
  'Coffee & Treats',
  'Leather Goods',
  'Paper & Stationery',
];

export default function ProductsPage() {
  const [collectionTab, setCollectionTab] = useState<CollectionTab>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [cart, setCart] = useState<ShopCartItem[]>([]);
  const [toastMsg, setToastMsg] = useState<string>('');
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Respect user reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  // Load persisted shopping cart
  useEffect(() => {
    try {
      const saved = localStorage.getItem('urbanfinds_shop_cart');
      if (saved) {
        setCart(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Persist shopping cart
  useEffect(() => {
    try {
      localStorage.setItem('urbanfinds_shop_cart', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  // GSAP Header entrance
  useEffect(() => {
    if (reducedMotion || !headerRef.current) return;
    gsap.fromTo(
      headerRef.current.children,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out' }
    );
  }, [reducedMotion]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (collectionTab === 'best-sellers' && !p.isFeatured) return false;
      if (collectionTab === 'new-arrivals' && p.id < 9) return false;
      if (selectedCategory !== 'all' && p.category !== selectedCategory)
        return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [collectionTab, selectedCategory, searchQuery]);

  // Reset gallery index when filters change
  useEffect(() => {
    setActiveIndex(0);
  }, [collectionTab, selectedCategory, searchQuery]);

  // GSAP Stagger for 2D grid fallback
  useEffect(() => {
    if (viewMode !== 'grid' || reducedMotion || !gridRef.current) return;
    gsap.fromTo(
      gridRef.current.children,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out' }
    );
  }, [viewMode, filteredProducts, reducedMotion]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (
    product: Product,
    quantity: number,
    selectedColor: string,
    selectedSize: string
  ) => {
    const key = `${product.id}-${selectedColor}-${selectedSize}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { key, product, quantity, selectedColor, selectedSize }];
    });

    setToastMsg(`Added ${quantity} × ${product.name} to your bag`);
    setTimeout(() => setToastMsg(''), 2800);
  };

  const handleUpdateCartQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const currentExhibit = filteredProducts[activeIndex] || filteredProducts[0];

  return (
    <div className="w-full min-h-screen bg-[#F7F3EE]">
      {/* Compact Minimalist Shop Navigation Bar */}
      <section className="bg-[#FAF7F2] border-b border-[#DDD5C8] py-3">
        <div
          ref={headerRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3"
        >
          {/* Left: Collection Tabs + Category */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Products' },
              { id: 'new-arrivals', label: 'New Arrivals' },
              { id: 'best-sellers', label: 'Best Sellers' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCollectionTab(tab.id as CollectionTab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  collectionTab === tab.id
                    ? 'bg-[#C4622D] text-white shadow-sm'
                    : 'bg-white text-[#4A5D55] border border-[#DDD5C8] hover:border-[#1E3A2F]'
                }`}
              >
                {tab.label}
              </button>
            ))}

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
              className="bg-white border border-[#DDD5C8] rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#1E3A2F] outline-none focus:border-[#1E3A2F] cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'Category: All' : cat}
                </option>
              ))}
            </select>
          </div>

          {/* Right: Search + View Mode + Bag */}
          <div className="flex flex-wrap items-center gap-2.5 ml-auto">
            <div className="relative w-48 sm:w-56">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8A9690]" />
              <input
                type="text"
                placeholder="Search pieces..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-[#DDD5C8] rounded-full pl-8 pr-7 py-1.5 text-xs outline-none focus:border-[#1E3A2F]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A9690] hover:text-[#1E3A2F]"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="inline-flex bg-[#EDE8E0] p-0.5 rounded-full border border-[#DDD5C8]">
              <button
                type="button"
                onClick={() => setViewMode('3d')}
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  viewMode === '3d'
                    ? 'bg-[#1E3A2F] text-white shadow-sm'
                    : 'text-[#4A5D55] hover:text-[#1E3A2F]'
                }`}
              >
                <Eye className="w-3 h-3" />
                <span>3D</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-[#1E3A2F] text-white shadow-sm'
                    : 'text-[#4A5D55] hover:text-[#1E3A2F]'
                }`}
              >
                <LayoutGrid className="w-3 h-3" />
                <span>Grid</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-1.5 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase shadow-sm transition-all"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#F8D580]" />
              <span>Bag</span>
              <span className="bg-[#F8D580] text-[#1E3A2F] w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold">
                {totalCartCount}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Showroom Stage */}
      {filteredProducts.length === 0 ? (
        <section className="py-24 px-4">
          <div className="max-w-md mx-auto text-center bg-white rounded-3xl border border-[#DDD5C8] p-10 shadow-sm">
            <Sparkles className="w-8 h-8 text-[#C4622D] mx-auto mb-3" />
            <h2 className="font-serif text-2xl text-[#1E3A2F] mb-2">
              No pieces match this curation
            </h2>
            <p className="text-xs text-[#8A9690] mb-6">
              Try clearing your search or switching back to All Products.
            </p>
            <button
              type="button"
              onClick={() => {
                setCollectionTab('all');
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="bg-[#1E3A2F] hover:bg-[#C4622D] text-white px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
            >
              Reset Showroom Filters
            </button>
          </div>
        </section>
      ) : viewMode === '3d' ? (
        <section className="relative">
          {/* 3D React Three Fiber Exhibition Gallery */}
          <ShopGallery3D
            products={filteredProducts}
            onSelectProduct={setActiveProduct}
            activeIndex={activeIndex}
            onActiveIndexChange={setActiveIndex}
            reducedMotion={reducedMotion}
          />

          {/* Bottom Showroom Controls & Current Exhibit Bar */}
          <div className="bg-[#FAF7F2] border-t border-[#DDD5C8] py-4 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Left: Current Exhibit Info */}
              {currentExhibit && (
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="text-xs font-bold tracking-widest text-[#8A9690] shrink-0">
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredProducts.length).padStart(2, '0')}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#C4622D]">
                      {currentExhibit.brand}
                    </div>
                    <div className="font-serif text-lg text-[#1E3A2F] truncate">
                      {currentExhibit.name} &mdash;{' '}
                      <span className="font-semibold">
                        {currentExhibit.price.toLocaleString()}{' '}
                        {currentExhibit.currency}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Center: Navigation Hint & Scrubber */}
              <div className="hidden lg:flex items-center gap-3 text-[11px] text-[#8A9690]">
                <MoveHorizontal className="w-4 h-4 text-[#C4622D]" />
                <span>
                  Scroll, drag, or press &larr; &rarr; to glide through gallery
                </span>
              </div>

              {/* Right: Prev / Inspect / Next Controls */}
              <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => Math.max(0, prev - 1))
                    }
                    disabled={activeIndex === 0}
                    className="w-9 h-9 rounded-full border border-[#DDD5C8] bg-white hover:border-[#1E3A2F] flex items-center justify-center text-[#1E3A2F] disabled:opacity-35 transition-all"
                    aria-label="Previous piece"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        Math.min(filteredProducts.length - 1, prev + 1)
                      )
                    }
                    disabled={activeIndex >= filteredProducts.length - 1}
                    className="w-9 h-9 rounded-full border border-[#DDD5C8] bg-white hover:border-[#1E3A2F] flex items-center justify-center text-[#1E3A2F] disabled:opacity-35 transition-all"
                    aria-label="Next piece"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {currentExhibit && (
                  <button
                    type="button"
                    onClick={() => setActiveProduct(currentExhibit)}
                    className="bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm transition-all"
                  >
                    Inspect Piece
                  </button>
                )}
              </div>
            </div>

            {/* Minimalist Gallery Progress Scrubber */}
            <div className="max-w-7xl mx-auto mt-3 flex gap-1.5">
              {filteredProducts.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Jump to ${p.name}`}
                  className={`h-1 rounded-full flex-1 transition-all duration-300 ${
                    idx === activeIndex
                      ? 'bg-[#C4622D]'
                      : 'bg-[#DDD5C8] hover:bg-[#8A9690]'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>
      ) : (
        /* 2D Editorial Grid Fallback */
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              ref={gridRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10"
            >
              {filteredProducts.map((product) => (
                <FramelessTiltCard
                  key={product.id}
                  product={product}
                  reducedMotion={reducedMotion}
                  onSelect={() => setActiveProduct(product)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Product Detail Overlay */}
      {activeProduct && (
        <ShopProductDetail
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
          onAddToCart={handleAddToCart}
          reducedMotion={reducedMotion}
        />
      )}

      {/* Shopping Bag Drawer */}
      <ShopCartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        reducedMotion={reducedMotion}
      />

      {/* Subtle Add-to-Bag Toast */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1E3A2F] text-[#F7F3EE] px-5 py-3 rounded-full shadow-xl border border-[#F8D580]/30 text-xs font-semibold flex items-center gap-2.5 animate-fade-in">
          <ShoppingBag className="w-4 h-4 text-[#F8D580]" />
          <span>{toastMsg}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="text-[#F8D580] underline ml-1"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}

/** Frameless product tile: the photo floats and tilts in 3D toward the pointer. */
function FramelessTiltCard({
  product,
  onSelect,
  reducedMotion,
}: {
  product: Product;
  onSelect: () => void;
  reducedMotion: boolean;
}) {
  const imageRef = React.useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !imageRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    imageRef.current.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(24px)`;
  };

  const reset = () => {
    if (imageRef.current) imageRef.current.style.transform = '';
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      className="cursor-pointer group flex flex-col outline-none"
      style={{ perspective: '900px' }}
    >
      <div onPointerMove={handleMove} onPointerLeave={reset} className="relative">
        <div
          ref={imageRef}
          className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-[0_18px_40px_-22px_rgba(30,58,47,0.45)] group-hover:shadow-[0_30px_60px_-24px_rgba(30,58,47,0.55)] transition-[transform,box-shadow] duration-500 ease-out will-change-transform group-focus-visible:ring-2 group-focus-visible:ring-[#C4622D]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#1E3A2F] text-[10px] font-bold px-2.5 py-1 rounded-full">
            {product.category}
          </div>
        </div>
      </div>

      <div className="pt-4 px-1">
        <div className="text-[10px] font-bold uppercase tracking-wider text-[#C4622D] mb-1">
          {product.brand}
        </div>
        <h3 className="font-semibold text-sm text-[#1E3A2F] mb-1 group-hover:text-[#C4622D] transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-[#8A9690] line-clamp-2 leading-relaxed mb-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="font-serif font-bold text-lg text-[#1E3A2F]">
            {product.price.toLocaleString()} {product.currency}
          </span>
          <span className="text-xs font-semibold text-[#1E3A2F] group-hover:text-[#C4622D] transition-colors">
            Inspect &rarr;
          </span>
        </div>
      </div>
    </div>
  );
}
