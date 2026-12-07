'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { postersData } from '@/data/postersData';
import { logosData } from '@/data/logosData';

// Verified, non-broken assets from public/logo/ and postersData
const EXTRA_LOGOS = [
  { id: 'ext-alsaj', title: 'Alsaj', category: 'Brand Identity', image: '/logo/Alsaj.png', colSpan: 4 },
  { id: 'ext-cardoc', title: 'Car Doc', category: 'Brand Identity', image: '/logo/Car doc.png', colSpan: 4 },
  { id: 'ext-caters', title: 'Caters', category: 'Hospitality Brand', image: '/logo/Caters logo.png', colSpan: 4 },
  { id: 'ext-esotek', title: 'Esotek', category: 'Brand Identity', image: '/logo/Esotek logo.png', colSpan: 4 },
  { id: 'ext-estatenest', title: 'Estate Nest Media', category: 'Brand Identity', image: '/logo/Estate nest media.png', colSpan: 4 },
  { id: 'ext-frame-1199', title: 'Brand Mark — Studio', category: 'Brand Identity', image: '/logo/Frame 1000001199.png', colSpan: 4 },
  { id: 'ext-fuqiao', title: 'Fuqiao Art', category: 'Brand Identity', image: '/logo/fuqiao logo.png', colSpan: 4 },
  { id: 'ext-ipixit', title: 'iPixit', category: 'Brand Identity', image: '/logo/ipixit logo.png', colSpan: 4 },
  { id: 'ext-kzm', title: 'KZM Consulting', category: 'Brand Identity', image: '/logo/kzm branding.png', colSpan: 4 },
  { id: 'ext-matis', title: 'Matis', category: 'Brand Identity', image: '/logo/Matis logo.png', colSpan: 4 },
  { id: 'ext-oenodpay', title: 'OenodPay', category: 'Fintech Brand', image: '/logo/oenodpay 1.png', colSpan: 4 },
  { id: 'ext-pyro', title: 'Pryo', category: 'Brand Identity', image: '/logo/pyro logo_white  jpg.png', colSpan: 4 },
  { id: 'ext-ryker', title: 'Ryker Capital', category: 'Fintech Brand', image: '/logo/Ryker Captital.png', colSpan: 4 },
  { id: 'ext-santos-1', title: 'Santos & Pinto', category: 'Brand Identity', image: '/logo/santos version 01.png', colSpan: 4 },
  { id: 'ext-santos-2', title: 'Santos & Pinto — Alt', category: 'Brand Identity', image: '/logo/santos version 02.png', colSpan: 4 },
  { id: 'ext-scds', title: 'SCDS', category: 'Brand Identity', image: '/logo/scds logo.jpg', colSpan: 4 },
  { id: 'ext-shuffle', title: 'Shuffle', category: 'Brand Identity', image: '/logo/shuffle.png', colSpan: 4 },
  { id: 'ext-slosh', title: 'Slosh AI', category: 'AI Brand', image: '/logo/Slosh ai logo.png', colSpan: 4 },
  { id: 'ext-speakeasy', title: 'Speak Easy', category: 'Brand Identity', image: '/logo/Speak easy 2.png', colSpan: 4 },
  { id: 'ext-tupper-main', title: 'Tupper Eat', category: 'Food & Packaging', image: '/logo/main tupper eat.png', colSpan: 4 },
  { id: 'ext-tupper-1', title: 'Tupper Eat — Mark', category: 'Food & Packaging', image: '/logo/tupper eat 1.png', colSpan: 4 },
  { id: 'ext-worldmenu', title: 'World Menu', category: 'Hospitality Brand', image: '/logo/world menu logo.png', colSpan: 4 },
];

export default function MenoaGraphicsGallery() {
  const [filter, setFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [failedIds, setFailedIds] = useState(() => new Set());

  const allItems = useMemo(() => {
    const seen = new Set();
    const items = [];

    // 1. Posters & Banners from postersData
    for (const p of postersData) {
      if (!p.image || seen.has(p.image)) continue;
      seen.add(p.image);
      const isWide = p.span === 'wide' || /banner|wide/i.test(p.format || p.title || '');
      items.push({
        id: p.id,
        kind: 'banner',
        title: p.title,
        category: p.category || 'Banner & Poster',
        year: p.year || '2025',
        image: p.image,
        desc: p.desc || '',
        colSpan: isWide ? 8 : 4,
      });
    }

    for (const ex of EXTRA_LOGOS) {
      if (seen.has(ex.image)) continue;
      seen.add(ex.image);
      items.push({
        ...ex,
        kind: 'logo',
        year: '2025',
        desc: '',
      });
    }

    // Move Shivmeera Mustard Oil 1L Regulatory Back Label to the end as a full-width 12-col spread
    const shivIdx = items.findIndex((i) => i.id === 'poster-shivmeera-pack-back');
    if (shivIdx !== -1) {
      const [shiv] = items.splice(shivIdx, 1);
      shiv.colSpan = 8;
      items.push(shiv);
    }

    return items;
  }, []);

  const visibleItems = useMemo(() => {
    return allItems.filter((item) => {
      if (failedIds.has(item.id)) return false;
      if (filter === 'logos') return item.kind === 'logo';
      if (filter === 'banners') return item.kind === 'banner';
      return true;
    });
  }, [allItems, filter, failedIds]);

  const activeItem = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  const handlePrev = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, handlePrev, handleNext]);

  const filters = [
    { id: 'all', label: `All (${visibleItems.length})` },
    { id: 'logos', label: 'Brand Marks' },
    { id: 'banners', label: 'Banners & Posters' },
  ];

  const bannerItems = useMemo(
    () => visibleItems.filter((i) => i.kind === 'banner'),
    [visibleItems]
  );
  const logoItems = useMemo(
    () => visibleItems.filter((i) => i.kind === 'logo'),
    [visibleItems]
  );

  const renderCard = (item, idx) => (
    <motion.article
      key={item.id}
      className={`mn-bento-card mn-bento-span-${item.colSpan || 4}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.4, delay: Math.min((idx % 3) * 0.05, 0.15) }}
    >
      <button
        type="button"
        className="mn-bento-trigger"
        onClick={() => setLightboxIdx(visibleItems.indexOf(item))}
        aria-label={`View ${item.title}`}
      >
        <div className="mn-bento-media">
          <img
            src={item.image}
            alt={item.title}
            className="mn-bento-img"
            loading={idx < 6 ? 'eager' : 'lazy'}
            onError={() => {
              setFailedIds((prev) => {
                const next = new Set(prev);
                next.add(item.id);
                return next;
              });
            }}
          />
        </div>
        <div className="mn-ed-caption">
          <h2 className="mn-ed-title">{item.title}</h2>
          <span className="mn-ed-cat">{item.category}</span>
        </div>
      </button>
    </motion.article>
  );

  return (
    <div className="mn-bento-exhibition">
      <div className="mn-filter-row" role="tablist" aria-label="Filter graphics categories">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            className={`mn-filter-pill ${filter === f.id ? 'is-active' : ''}`}
            onClick={() => {
              setFilter(f.id);
              setLightboxIdx(null);
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {(filter === 'all' || filter === 'banners') && bannerItems.length > 0 && (
        <section className="mn-gfx-section" aria-label="Banners and posters" style={{ marginTop: 28 }}>
          <div className="mn-gfx-head" style={{ marginBottom: 18 }}>
            <h2 className="mn-h2-sub">Banners &amp; Posters</h2>
          </div>
          <div className="mn-bento-grid mn-bento-grid--3">
            {bannerItems.map((item, idx) => renderCard(item, idx))}
          </div>
        </section>
      )}

      {(filter === 'all' || filter === 'logos') && logoItems.length > 0 && (
        <section className="mn-gfx-section" aria-label="Logos and brand marks" style={{ marginTop: 56 }}>
          <div className="mn-gfx-head" style={{ marginBottom: 18 }}>
            <h2 className="mn-h2-sub">Logos &amp; Brand Marks</h2>
          </div>
          <div className="mn-bento-grid mn-bento-grid--2">
            {logoItems.map((item, idx) => renderCard(item, idx))}
          </div>
        </section>
      )}

      {activeItem && (
        <div
          className="mn-gfx-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIdx(null)}
        >
          <div className="mn-gfx-modal" onClick={(e) => e.stopPropagation()}>
            <div className="mn-gfx-modal-bar">
              <div>
                <p className="mn-gfx-modal-kicker">
                  {activeItem.category} · {activeItem.year} ({lightboxIdx + 1} / {visibleItems.length})
                </p>
                <h2 className="mn-project-title" style={{ margin: 0 }}>
                  {activeItem.title}
                </h2>
              </div>
              <div className="mn-gfx-modal-controls">
                <button
                  type="button"
                  className="mn-gfx-icon-btn"
                  onClick={handlePrev}
                  aria-label="Previous artwork"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="mn-gfx-icon-btn"
                  onClick={handleNext}
                  aria-label="Next artwork"
                >
                  <ChevronRight size={18} />
                </button>
                <button
                  type="button"
                  className="mn-gfx-icon-btn"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="mn-gfx-modal-stage">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                style={{ maxWidth: '100%', maxHeight: '75vh', objectFit: 'contain' }}
              />
            </div>

            {activeItem.desc && (
              <div className="mn-gfx-modal-foot">
                <p className="mn-body-p" style={{ marginBottom: 10 }}>
                  {activeItem.desc}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
