import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { logosData } from '@/data/logosData';

export function generateStaticParams() {
  return logosData
    .filter((item) => Array.isArray(item.screens) && item.screens.length > 0)
    .map((item) => ({ id: item.id }));
}

export default function BrandIdentityDetailPage({ params }) {
  const item = logosData.find((entry) => entry.id === params.id);
  if (!item) {
    notFound();
  }

  const screens = Array.isArray(item.screens) && item.screens.length > 0
    ? item.screens
    : [item.image];

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#181512] px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/graphics"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6B6560] hover:text-[#181512] transition-colors mb-10"
        >
          ← Back to Graphics &amp; Brand Identity
        </Link>

        <header className="mb-14 border-b border-[#E5E0D8] pb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.14em] text-[#6B6560] mb-4">
            <span>{item.category}</span>
            <span>·</span>
            <span>{item.industry}</span>
            <span>·</span>
            <span>{item.year}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">
            {item.title}
          </h1>
          <p className="text-lg text-[#4A453F] max-w-3xl leading-relaxed mb-6">
            {item.desc}
          </p>
          {Array.isArray(item.deliverables) && item.deliverables.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {item.deliverables.map((del) => (
                <span
                  key={del}
                  className="rounded-full border border-[#D8D2C9] bg-white px-3.5 py-1 text-xs font-medium text-[#181512]"
                >
                  {del}
                </span>
              ))}
            </div>
          )}
        </header>

        <section aria-label="Brand Guideline Screens" className="space-y-8">
          {screens.map((src, idx) => (
            <figure
              key={src}
              className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white shadow-sm"
            >
              <img
                src={src}
                alt={`${item.title} — Screen ${idx + 1}`}
                className="w-full h-auto block"
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
            </figure>
          ))}
        </section>
      </div>
    </main>
  );
}
