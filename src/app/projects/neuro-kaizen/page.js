'use client';

import React from 'react';
import {
  MvHeader,
  MvCase,
  MvCta,
  MvFooter,
  MvPageTrans,
} from '@/components/voss';

export default function NeuroKaizenProjectsPage() {
  return (
    <main style={{ minHeight: '100vh', background: '#0B0F14', color: '#E6EDF3' }}>
      <MvPageTrans />
      <MvHeader links="Home:/, Case Studies:/work, Graphics:/graphics, About:/about, Resume:/resume, Contact:/contact" />
      <MvCase slug="neuro-kaizen" />
      <MvCta />
      <MvFooter pages="Case Studies:/work, Graphics:/graphics, About:/about, Resume:/resume, Contact:/contact" />
    </main>
  );
}
