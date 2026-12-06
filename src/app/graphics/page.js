import React from 'react';
import MenoaHeader from '@/components/menoa/MenoaHeader';
import MenoaFooter from '@/components/menoa/MenoaFooter';
import MenoaButton from '@/components/menoa/MenoaButton';
import MenoaGraphicsGallery from '@/components/menoa/MenoaGraphicsGallery';
import { HeroEntrance } from '@/components/portfolio/Motion';

export const metadata = {
  title: 'Graphics, Logos & Banners',
  description:
    'Brand logos, commercial banners, event posters, and packaging design showcase by Sheelash Singh Bhadoriya.',
};

export default function GraphicsPage() {
  return (
    <>
      <MenoaHeader />
      <main className="mn-main">
        <div className="mn-container">
          <HeroEntrance>
            <div className="mn-page-hero">
              <span className="mn-eyebrow">Graphics &amp; Brand Identity</span>
              <h1 className="mn-h1" style={{ maxWidth: 700 }}>
                Logos, banners &amp; visual design.
              </h1>
              <p className="mn-lead-p" style={{ maxWidth: 620 }}>
                30 custom brand marks alongside 8 commercial banners, event posters, and retail packaging deliverables designed across product and client engagements.
              </p>
            </div>
          </HeroEntrance>

          <MenoaGraphicsGallery />

          <section className="mn-cs-archive-banner" style={{ marginBottom: 88 }}>
            <div>
              <h2 className="mn-project-title" style={{ marginBottom: 4 }}>
                Need product UX, brand identity, or launch banners?
              </h2>
              <p className="mn-body-p" style={{ marginBottom: 0 }}>
                Explore full UX case studies or reach out directly to discuss your team&apos;s design needs.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <MenoaButton href="/case-studies" label="View case studies" variant="primary" />
              <MenoaButton href="/contact" label="Let's chat" variant="secondary" />
            </div>
          </section>
        </div>
      </main>
      <MenoaFooter />
    </>
  );
}
