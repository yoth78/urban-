'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import GiftBuilder from '@/components/GiftBuilder';
import GiftInspirationSection from '@/components/GiftInspirationSection';

function GiftBuilderWrapper() {
  const searchParams = useSearchParams();
  const recipient = searchParams.get('recipient') || undefined;
  const theme = searchParams.get('theme') || undefined;
  const budgetStr = searchParams.get('budget');
  const budget = budgetStr ? parseFloat(budgetStr) : undefined;
  const collectionId = searchParams.get('collection') || undefined;

  return (
    <div>
      <GiftBuilder
        initialRecipient={recipient}
        initialBudget={budget}
        initialTheme={theme}
        initialCollectionId={collectionId}
      />
      <GiftInspirationSection />
    </div>
  );
}

export default function GiftBuilderPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F7F3EE]">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 rounded-full border-4 border-[#1E3A2F] border-t-transparent animate-spin mx-auto" />
            <div className="font-serif text-xl text-[#1E3A2F]">Loading Custom Gift Builder...</div>
          </div>
        </div>
      }
    >
      <GiftBuilderWrapper />
    </Suspense>
  );
}
