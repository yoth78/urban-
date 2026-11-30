"use client";

import dynamic from "next/dynamic";

const GiftBox3D = dynamic(() => import("@/components/GiftBox3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[360px] rounded-2xl bg-[#152820] animate-pulse flex items-center justify-center text-xs text-[#8A9690]">
      Loading 3D Artisan Box...
    </div>
  ),
});

export default function HomeGiftBoxShowcase() {
  return (
    <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/20">
      <GiftBox3D ribbonColor="Burnt Orange" itemCount={4} hasGreetingCard={true} />
    </div>
  );
}
