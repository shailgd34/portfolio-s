'use client';

import React from 'react';
import {
  MvHeader,
  MvCase,
  MvCta,
  MvFooter,
  MvPageTrans,
} from '@/components/voss';

export default function FreshArtClubWorkPage() {
  return (
    <main style={{ minHeight: '100vh', background: '#141210', color: '#F1ECE4' }}>
      <MvPageTrans />
      <MvHeader links="Home:/, Case Studies:/work, Graphics:/graphics, About:/about, Resume:/resume, Contact:/contact" />
      <MvCase slug="fresh-art-club" />
      <MvCta />
      <MvFooter pages="Case Studies:/work, Graphics:/graphics, About:/about, Resume:/resume, Contact:/contact" />
    </main>
  );
}
