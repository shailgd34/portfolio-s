'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import MenoaHeader from '@/components/menoa/MenoaHeader';
import MenoaFooter from '@/components/menoa/MenoaFooter';
import MenoaButton from '@/components/menoa/MenoaButton';
import { MenoaAvailabilityPill } from '@/components/menoa/MenoaHomeSections';
import { HeroEntrance } from '@/components/portfolio/Motion';
import { PROFILE } from '@/data/portfolioContent';

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
    <>
      <MenoaHeader />
      <main className="mn-main">
        <div className="mn-container-narrow" style={{ paddingTop: 184, paddingBottom: 112 }}>
          <HeroEntrance>
            <MenoaAvailabilityPill />

            <h1 className="mn-h1" style={{ marginTop: 24 }}>
              Let&apos;s work together.
            </h1>

            <p className="mn-lead-p" style={{ marginTop: 20, maxWidth: 620 }}>
              I&apos;m open to Senior Product Designer, Product Designer, and Senior UI/UX Designer roles, as well as select end-to-end product design collaborations.
            </p>

            <div className="mn-cta-row" style={{ justifyContent: 'flex-start', marginTop: 36 }}>
              <MenoaButton
                href={`mailto:${PROFILE.email}`}
                label={PROFILE.email}
                variant="primary"
                icon={<Mail size={15} />}
              />
              <MenoaButton
                onClick={handleCopy}
                label={copied ? 'Copied' : 'Copy email'}
                variant="secondary"
                icon={copied ? <Check size={15} /> : <Copy size={15} />}
              />
              <MenoaButton
                href={PROFILE.linkedin}
                label="LinkedIn"
                variant="secondary"
                external
                icon={<ArrowUpRight size={15} />}
              />
            </div>

            <div className="mn-note-box" style={{ marginTop: 40, maxWidth: 520 }}>
              Based in {PROFILE.location} &middot; {PROFILE.phone} &middot;{' '}
              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'underline' }}
              >
                Open PDF Resume
              </a>
            </div>
          </HeroEntrance>
        </div>
      </main>
      <MenoaFooter />
    </>
  );
}
