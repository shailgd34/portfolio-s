'use client';

import React from 'react';
import {
  MvHeader,
  MvWorkIndex,
  MvCta,
  MvFooter,
  MvPageTrans,
} from '@/components/voss';

export default function LegacyVossWorkPage() {
  return (
    <main style={{ minHeight: '100vh', background: '#141210', color: '#F1ECE4' }}>
      <MvPageTrans enabled={false} />
      <MvHeader
        links="New Portfolio:/, Voss Home:/voss, Voss Work:/voss/work, Graphics:/graphics, Resume:/resume"
        ctaLabel="Back to New Site"
        ctaLink="/"
      />
      <MvWorkIndex />
      <MvCta />
      <MvFooter />
    </main>
  );
}
