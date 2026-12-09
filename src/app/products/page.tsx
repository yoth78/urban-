'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { PRODUCTS, Product } from '@/data/mockData';
import ShopProductDetail, { getProductOptions } from '@/components/ShopProductDetail';
import ShopCartDrawer, { ShopCartItem } from '@/components/ShopCartDrawer';
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  LayoutGrid,
  MoveHorizontal,
  Plus,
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
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';

const COLLECTION_TABS: { id: CollectionTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'new-arrivals', label: 'New Arrivals' },
  { id: 'best-sellers', label: 'Best Sellers' },
];

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'name', label: 'Name: A to Z' },
];

const isNewArrival = (p: Product) => p.id >= 9;
const MAKER_COUNT = new Set(PRODUCTS.map((p) => p.brand)).size;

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
  const [sortBy, setSortBy] = useState<SortOption>('featured');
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

  // Phones start in the lighter grid view; the 3D gallery stays the default on larger screens
  useEffect(() => {
    if (window.matchMedia('(max-width: 767px)').matches) setViewMode('grid');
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

  // Products matching the collection tab and search (before the category filter),
  // used for the per-category counts on the chips.
  const baseProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (collectionTab === 'best-sellers' && !p.isFeatured) return false;
      if (collectionTab === 'new-arrivals' && !isNewArrival(p)) return false;
      if (q) {
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [collectionTab, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: baseProducts.length };
    for (const p of baseProducts) counts[p.category] = (counts[p.category] || 0) + 1;
    return counts;
  }, [baseProducts]);

  const filteredProducts = useMemo(() => {
    const list = baseProducts.filter(
      (p) => selectedCategory === 'all' || p.category === selectedCategory
    );
    switch (sortBy) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'name':
        return [...list].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return [...list].sort((a, b) => Number(!!b.isFeatured) - Number(!!a.isFeatured));
    }
  }, [baseProducts, selectedCategory, sortBy]);

  const hasActiveFilters =
    collectionTab !== 'all' || selectedCategory !== 'all' || searchQuery.trim() !== '';

  const clearAllFilters = () => {
    setCollectionTab('all');
    setSelectedCategory('all');
    setSearchQuery('');
  };

  // Reset gallery index when filters or sorting change
  useEffect(() => {
    setActiveIndex(0);
  }, [collectionTab, selectedCategory, searchQuery, sortBy]);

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

  // One-tap add from the grid, using the product's default colour and size
  const handleQuickAdd = (product: Product) => {
    const options = getProductOptions(product);
    handleAddToCart(product, 1, options.colors[0]?.name ?? 'Standard', options.sizes[0] ?? 'Standard');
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
      {/* Page Header */}
      <section className="bg-[#F7F3EE] pt-12 sm:pt-16 pb-8">
        <div
          ref={headerRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="eyebrow block mb-2">THE SHOP</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#1E3A2F] leading-[1.05] mb-3">
              Handmade pieces,{' '}
              <span className="font-script text-[#C4622D] text-5xl sm:text-6xl lg:text-7xl">curated</span>{' '}
              for gifting.
            </h1>
            <p className="text-sm sm:text-base text-[#4A5D55] leading-relaxed">
              Small-batch ceramics, textiles, leather, skincare and coffee from independent Ethiopian makers. Walk
              the 3D showroom or browse the grid.
            </p>
          </div>
          <dl className="flex gap-8 sm:gap-10 shrink-0">
            {[
              { value: PRODUCTS.length, label: 'Pieces' },
              { value: CATEGORIES.length - 1, label: 'Crafts' },
              { value: MAKER_COUNT, label: 'Makers' },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-serif text-3xl sm:text-4xl text-[#1E3A2F] leading-none">{stat.value}</dd>
                <div aria-hidden="true" className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A9690] mt-1.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Sticky Toolbar */}
      <section className="md:sticky md:top-20 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-y border-[#DDD5C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-2 space-y-3">
          {/* Row 1: collection tabs · search · view · bag */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="tablist"
              aria-label="Collections"
              className="inline-flex bg-[#EDE8E0] p-1 rounded-full border border-[#DDD5C8] max-w-full overflow-x-auto [scrollbar-width:none]"
            >
              {COLLECTION_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={collectionTab === tab.id}
                  onClick={() => setCollectionTab(tab.id)}
                  className={`shrink-0 h-9 px-4 rounded-full text-sm font-semibold transition-all ${
                    collectionTab === tab.id
                      ? 'bg-[#C4622D] text-white shadow-sm'
                      : 'text-[#4A5D55] hover:text-[#1E3A2F]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative flex-1 min-w-[130px] sm:min-w-[180px] sm:max-w-xs ml-auto">
              <label htmlFor="shop-search" className="sr-only">
                Search pieces
              </label>
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A9690] pointer-events-none" />
              <input
                id="shop-search"
                type="search"
                placeholder="Search pieces, makers…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 bg-white border border-[#DDD5C8] rounded-full pl-10 pr-10 text-sm outline-none focus:border-[#1E3A2F] focus:ring-2 focus:ring-[#1E3A2F]/10 [&::-webkit-search-cancel-button]:hidden"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-[#8A9690] hover:text-[#1E3A2F] hover:bg-[#F7F3EE]"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="View mode"
              className="inline-flex bg-[#EDE8E0] p-1 rounded-full border border-[#DDD5C8]"
            >
              {(
                [
                  { id: '3d', label: '3D', icon: Eye },
                  { id: 'grid', label: 'Grid', icon: LayoutGrid },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={viewMode === id}
                  onClick={() => setViewMode(id)}
                  className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-sm font-semibold transition-all ${
                    viewMode === id ? 'bg-[#1E3A2F] text-white shadow-sm' : 'text-[#4A5D55] hover:text-[#1E3A2F]'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">{label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open bag, ${totalCartCount} item${totalCartCount === 1 ? '' : 's'}`}
              className="inline-flex items-center gap-2 h-11 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] pl-4 pr-3 rounded-full text-sm font-semibold shadow-sm transition-all"
            >
              <ShoppingBag className="w-4 h-4 text-[#F8D580]" />
              <span className="hidden sm:inline">Bag</span>
              <span className="bg-[#F8D580] text-[#1E3A2F] min-w-[1.375rem] h-[1.375rem] px-1 rounded-full flex items-center justify-center text-xs font-bold tabular-nums">
                {totalCartCount}
              </span>
            </button>
          </div>

          {/* Row 2: category chips (scroll horizontally on small screens) */}
          <div
            role="group"
            aria-label="Filter by craft"
            className="-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const count = categoryCounts[cat] || 0;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat)}
                  disabled={!active && count === 0}
                  className={`shrink-0 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-sm border transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                    active
                      ? 'bg-[#1E3A2F] text-white border-[#1E3A2F] font-semibold'
                      : 'bg-white text-[#4A5D55] border-[#DDD5C8] hover:border-[#1E3A2F] hover:text-[#1E3A2F]'
                  }`}
                >
                  {cat === 'all' ? 'All crafts' : cat}
                  <span className={`text-xs tabular-nums ${active ? 'text-[#F8D580]' : 'text-[#8A9690]'}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results bar: count, active filters, sort */}
      {filteredProducts.length > 0 && (
        <section className="bg-[#F7F3EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center gap-3">
            <p className="text-sm text-[#4A5D55]" aria-live="polite">
              <span className="font-semibold text-[#1E3A2F]">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </p>

            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2">
                {collectionTab !== 'all' && (
                  <FilterPill
                    label={COLLECTION_TABS.find((t) => t.id === collectionTab)!.label}
                    onRemove={() => setCollectionTab('all')}
                  />
                )}
                {selectedCategory !== 'all' && (
                  <FilterPill label={selectedCategory} onRemove={() => setSelectedCategory('all')} />
                )}
                {searchQuery.trim() && (
                  <FilterPill label={`“${searchQuery.trim()}”`} onRemove={() => setSearchQuery('')} />
                )}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-sm font-semibold text-[#C4622D] hover:underline underline-offset-4 px-1"
                >
                  Clear all
                </button>
              </div>
            )}

            <label className="ml-auto inline-flex items-center gap-2 text-sm text-[#4A5D55]">
              <ArrowUpDown className="w-4 h-4 text-[#8A9690]" />
              <span className="sr-only sm:not-sr-only">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 bg-white border border-[#DDD5C8] rounded-full pl-3.5 pr-8 text-sm font-semibold text-[#1E3A2F] outline-none focus:border-[#1E3A2F] cursor-pointer"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>
      )}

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
              onClick={clearAllFilters}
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
                  <div className="text-sm font-bold tracking-widest text-[#8A9690] shrink-0 tabular-nums">
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredProducts.length).padStart(2, '0')}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#C4622D]">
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
              <div className="hidden lg:flex items-center gap-3 text-xs text-[#8A9690]">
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
                    className="w-11 h-11 rounded-full border border-[#DDD5C8] bg-white hover:border-[#1E3A2F] flex items-center justify-center text-[#1E3A2F] disabled:opacity-35 transition-all"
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
                    className="w-11 h-11 rounded-full border border-[#DDD5C8] bg-white hover:border-[#1E3A2F] flex items-center justify-center text-[#1E3A2F] disabled:opacity-35 transition-all"
                    aria-label="Next piece"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {currentExhibit && (
                  <button
                    type="button"
                    onClick={() => setActiveProduct(currentExhibit)}
                    className="h-11 bg-[#1E3A2F] hover:bg-[#C4622D] text-[#F7F3EE] px-6 rounded-full text-sm font-semibold shadow-sm transition-all"
                  >
                    Inspect piece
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
                  className={`h-1.5 rounded-full flex-1 transition-all duration-300 ${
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
        <section className="pt-2 pb-20 bg-[#F7F3EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              ref={gridRef}
              className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10 sm:gap-y-12"
            >
              {filteredProducts.map((product) => (
                <FramelessTiltCard
                  key={product.id}
                  product={product}
                  reducedMotion={reducedMotion}
                  onSelect={() => setActiveProduct(product)}
                  onQuickAdd={() => handleQuickAdd(product)}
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
        <div role="status" aria-live="polite" className="fixed bottom-6 right-6 left-6 sm:left-auto z-50 bg-[#1E3A2F] text-[#F7F3EE] px-5 py-3 rounded-full shadow-xl border border-[#F8D580]/30 text-xs font-semibold flex items-center gap-2.5 animate-fade-in">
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

function FilterPill({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 h-8 pl-3 pr-1 rounded-full bg-[#ECF1EE] text-[#1E3A2F] text-sm font-medium">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove filter ${label}`}
        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-[#1E3A2F] hover:text-white transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </span>
  );
}

/** Frameless product tile: the photo floats and tilts in 3D toward the pointer. */
function FramelessTiltCard({
  product,
  onSelect,
  onQuickAdd,
  reducedMotion,
}: {
  product: Product;
  onSelect: () => void;
  onQuickAdd: () => void;
  reducedMotion: boolean;
}) {
  const imageRef = React.useRef<HTMLDivElement>(null);
  const [added, setAdded] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !imageRef.current || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    imageRef.current.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(20px)`;
  };

  const reset = () => {
    if (imageRef.current) imageRef.current.style.transform = '';
  };

  const quickAdd = () => {
    onQuickAdd();
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="group flex flex-col">
      <div
        onPointerMove={handleMove}
        onPointerLeave={reset}
        className="relative"
        style={{ perspective: '900px' }}
      >
        <div
          ref={imageRef}
          className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#EDE8E0] shadow-[0_18px_40px_-22px_rgba(30,58,47,0.45)] group-hover:shadow-[0_30px_60px_-24px_rgba(30,58,47,0.55)] transition-[transform,box-shadow] duration-500 ease-out will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <button
            type="button"
            onClick={onSelect}
            aria-label={`View details for ${product.name}`}
            className="absolute inset-0 w-full h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C4622D] rounded-2xl"
          >
            <img
              src={product.image}
              alt=""
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
          </button>

          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
            {product.isFeatured && (
              <span className="bg-[#C4622D] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">Best seller</span>
            )}
            {isNewArrival(product) && (
              <span className="bg-[#1E3A2F] text-[#F8D580] text-[11px] font-bold px-2.5 py-1 rounded-full">New</span>
            )}
          </div>

          {/* Quick add: always visible on touch, slides in on hover with a mouse */}
          <button
            type="button"
            onClick={quickAdd}
            aria-label={`Add ${product.name} to bag`}
            className="absolute bottom-3 right-3 sm:left-3 h-10 px-3 sm:px-4 rounded-full bg-white/95 backdrop-blur-sm text-[#1E3A2F] text-sm font-semibold shadow-md inline-flex items-center justify-center gap-1.5 hover:bg-[#1E3A2F] hover:text-white transition-all duration-300 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0"
          >
            {added ? (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Added</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add to bag</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="pt-3.5 px-0.5 flex flex-col gap-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-sm sm:text-base text-[#1E3A2F] leading-snug">
            <button
              type="button"
              onClick={onSelect}
              className="text-left hover:text-[#C4622D] transition-colors focus:outline-none focus-visible:underline"
            >
              {product.name}
            </button>
          </h3>
          <span className="font-serif font-semibold text-base sm:text-lg text-[#1E3A2F] whitespace-nowrap tabular-nums">
            {product.price.toLocaleString()} <span className="text-xs font-sans text-[#8A9690]">{product.currency}</span>
          </span>
        </div>
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#C4622D]">{product.brand}</div>
        <p className="hidden sm:block text-sm text-[#4A5D55] line-clamp-2 leading-relaxed mt-0.5">{product.description}</p>
      </div>
    </article>
  );
}
