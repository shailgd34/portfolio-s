'use client';

import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { postersData } from '@/data/postersData';
import { logosData } from '@/data/logosData';

const FILTERS = [
  { id: 'all', label: `All (${logosData.length + postersData.length})` },
  { id: 'logos', label: `Logos & Brand Marks (${logosData.length})` },
  { id: 'banners', label: `Banners, Posters & Packaging (${postersData.length})` },
];

export default function MenoaGraphicsGallery() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null); // { kind: 'logo' | 'banner', item, index, list }
  const [surface, setSurface] = useState('light');

  const orderedBanners = [
    ...postersData.filter((p) => p.id !== 'poster-shivmeera-pack-back'),
    ...postersData.filter((p) => p.id === 'poster-shivmeera-pack-back'),
  ];

  const showLogos = filter === 'all' || filter === 'logos';
  const showBanners = filter === 'all' || filter === 'banners';

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelected(null);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (selected.index + 1) % selected.list.length;
        setSelected({ ...selected, index: nextIdx, item: selected.list[nextIdx] });
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = (selected.index - 1 + selected.list.length) % selected.list.length;
        setSelected({ ...selected, index: prevIdx, item: selected.list[prevIdx] });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const openModal = (kind, item, index, list) => {
    setSelected({ kind, item, index, list });
    setSurface(kind === 'logo' && item.bgColor ? 'brand' : 'light');
  };

  return (
    <>
      <div className="mn-filter-row" role="tablist" aria-label="Filter graphics categories">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`mn-filter-pill ${filter === f.id ? 'is-active' : ''}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Banners, Posters & Packaging */}
      {showBanners && (
        <section className="mn-gfx-section" aria-label="Banners, posters and packaging">
          <div className="mn-gfx-head">
            <h2 className="mn-h2-sub">Banners &amp; Posters</h2>
          </div>

          <div className="mn-gfx-banner-grid">
            {orderedBanners.map((item, idx) => {
              const isWide = item.id === 'poster-shivmeera-pack-back';
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.3, delay: (idx % 3) * 0.03 }}
                  className={`mn-gfx-card ${isWide ? 'mn-gfx-card--wide' : ''}`.trim()}
                >
                  <button
                    type="button"
                    onClick={() => openModal('banner', item, idx, orderedBanners)}
                    className="mn-gfx-card-btn"
                    aria-label={`Inspect ${item.title}`}
                  >
                    <div
                      className={`mn-gfx-thumb ${
                        isWide ? 'mn-gfx-thumb--banner-wide' : 'mn-gfx-thumb--banner'
                      }`}
                    >
                      <img src={item.image} alt={item.title} loading={idx < 4 ? 'eager' : 'lazy'} />
                    </div>
                    <div className="mn-gfx-meta mn-gfx-meta--simple">
                      <h3 className="mn-project-title">{item.title}</h3>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        </section>
      )}

      {/* Logos & Brand Identities */}
      {showLogos && (
        <section className="mn-gfx-section" aria-label="Logos and brand identities">
          <div className="mn-gfx-head">
            <h2 className="mn-h2-sub">Logos &amp; Brand Marks</h2>
            <p className="mn-body-p" style={{ marginBottom: 0 }}>
              30 logotypes, geometric monograms, and visual marks designed for web, mobile apps, and commercial brands.
            </p>
          </div>

          <div className="mn-gfx-logo-grid">
            {logosData.map((logo, idx) => (
              <motion.article
                key={logo.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.28, delay: (idx % 4) * 0.025 }}
                className="mn-gfx-card"
              >
                <button
                  type="button"
                  onClick={() => openModal('logo', logo, idx, logosData)}
                  className="mn-gfx-card-btn"
                  aria-label={`Inspect ${logo.title} logo`}
                >
                  <div
                    className="mn-gfx-thumb mn-gfx-thumb--logo"
                    style={{ backgroundColor: logo.bgColor || '#F7F7F7' }}
                  >
                    <img src={logo.image} alt={`${logo.title} logo`} loading={idx < 6 ? 'eager' : 'lazy'} />
                  </div>
                  <div className="mn-gfx-meta">
                    <div className="mn-gfx-meta-top">
                      <span className="mn-gfx-tag">{logo.category}</span>
                      <span className="mn-gfx-year">{logo.year}</span>
                    </div>
                    <h3 className="mn-project-title">{logo.title}</h3>
                    <p className="mn-project-cat">{logo.industry || logo.client}</p>
                  </div>
                </button>
              </motion.article>
            ))}
          </div>
        </section>
      )}

      {/* Clean Lightbox Modal */}
      {selected && (
        <div
          className="mn-gfx-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.item.title}
          data-lenis-prevent
          onClick={() => setSelected(null)}
        >
          <div className="mn-gfx-modal" onClick={(e) => e.stopPropagation()}>
            <div className="mn-gfx-modal-bar">
              <div>
                <p className="mn-gfx-modal-kicker">
                  {selected.item.category} &middot; {selected.item.year}
                </p>
                <h2 className="mn-project-title" style={{ margin: 0 }}>
                  {selected.item.title}
                </h2>
              </div>

              <div className="mn-gfx-modal-controls">
                <button
                  type="button"
                  onClick={() =>
                    setSurface((prev) => (prev === 'dark' ? 'light' : 'dark'))
                  }
                  className="mn-gfx-icon-btn"
                  title="Toggle background surface"
                  aria-label="Toggle light or dark background surface"
                >
                  {surface === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx =
                      (selected.index - 1 + selected.list.length) % selected.list.length;
                    setSelected({ ...selected, index: prevIdx, item: selected.list[prevIdx] });
                  }}
                  className="mn-gfx-icon-btn"
                  aria-label="Previous item"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (selected.index + 1) % selected.list.length;
                    setSelected({ ...selected, index: nextIdx, item: selected.list[nextIdx] });
                  }}
                  className="mn-gfx-icon-btn"
                  aria-label="Next item"
                >
                  <ChevronRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="mn-gfx-icon-btn"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div
              className="mn-gfx-modal-stage"
              style={{
                backgroundColor:
                  surface === 'dark'
                    ? '#111111'
                    : surface === 'brand' && selected.item.bgColor
                      ? selected.item.bgColor
                      : '#FAFAFA',
              }}
            >
              <img src={selected.item.image} alt={selected.item.title} />
            </div>

            <div className="mn-gfx-modal-foot">
              <p className="mn-body-p" style={{ marginBottom: 10 }}>
                {selected.item.desc}
              </p>
              {Array.isArray(selected.item.deliverables) && (
                <div className="mn-bento-pills">
                  {selected.item.deliverables.map((d) => (
                    <span key={d} className="mn-inner-pill">
                      {d}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
