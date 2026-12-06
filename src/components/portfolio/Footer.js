'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import Container from './Container';
import { FadeIn } from './Motion';
import { PROFILE } from '@/data/portfolioContent';

export default function Footer({ showContactBand = true }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
    <footer className="pf-footer" id={showContactBand ? 'contact' : undefined}>
      <Container>
        {showContactBand && (
          <FadeIn>
            <div className="pf-contact-band">
              <div className="pf-contact-main">
                <h2 className="pf-h-section pf-serif">Let&apos;s work together.</h2>
                <p className="pf-contact-sub">
                  I&apos;m open to new product design opportunities. If you think my experience matches your requirements, I&apos;d be happy to connect.
                </p>
              </div>

              <div className="pf-contact-actions">
                <div className="pf-email-row">
                  <a href={`mailto:${PROFILE.email}`} className="pf-btn pf-btn--primary">
                    <span>{PROFILE.email}</span>
                    <ArrowUpRight size={16} strokeWidth={1.75} />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="pf-btn pf-btn--secondary"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copied ? 'Copied' : 'Copy email'}</span>
                  </button>
                </div>

                <div className="pf-contact-links">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pf-text-link"
                  >
                    LinkedIn
                    <ArrowUpRight size={15} />
                  </a>
                  <a
                    href={PROFILE.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pf-text-link"
                  >
                    Resume (PDF)
                    <ArrowUpRight size={15} />
                  </a>
                  <Link href="/resume" className="pf-text-link">
                    Web Resume
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        )}

        <div className="pf-footer-bottom">
          <p className="pf-footer-meta">
            &copy; {new Date().getFullYear()} {PROFILE.name} &middot; {PROFILE.location}
          </p>
          <div className="pf-footer-nav">
            <Link href="/work">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/resume">Resume</Link>
            <Link href="/voss" title="View preserved earlier portfolio design">
              Previous Edition
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
