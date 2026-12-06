'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import {
  MvHeader,
  MvCase,
  MvCta,
  MvFooter,
  MvPageTrans,
} from '@/components/voss';

export default function LegacyVossCasePage() {
  const params = useParams();
  const slug = params?.slug ? String(params.slug) : '';

  return (
    <main style={{ minHeight: '100vh', background: '#141210', color: '#F1ECE4' }}>
      <MvPageTrans enabled={false} />
      <MvHeader
        links="New Portfolio:/, Voss Home:/voss, Voss Work:/voss/work, Graphics:/graphics, Resume:/resume"
        ctaLabel="Back to New Site"
        ctaLink="/"
      />
      <MvCase slug={slug} backLink="/voss/work" backLabel="All legacy work" />
      <MvCta />
      <MvFooter />
    </main>
  );
}
