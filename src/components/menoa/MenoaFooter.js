import React from 'react';
import Link from 'next/link';
import { PROFILE } from '@/data/portfolioContent';
import BackToTopButton from './BackToTopButton';

export default function MenoaFooter({ editorial = false }) {
  return (
    <>
    <footer className="mn-footer">
      <div className={editorial ? 'mn-container mn-container--editorial' : 'mn-container'}>
        <div className="mn-footer-top">
          <div className="mn-footer-info">
            <p>
              <span>Email: </span>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </p>
            <p>
              <span>Based in: </span>
              <span>{PROFILE.location}</span>
            </p>
            <p>
              <span>Available for: </span>
              <span>Senior Product Designer Roles &amp; Projects</span>
            </p>
          </div>

          <div className="mn-footer-cols">
            <div className="mn-footer-col">
              <p className="mn-footer-col-label">Pages</p>
              <Link href="/">Home</Link>
              <Link href="/case-studies">Case Studies</Link>
              <Link href="/work">Work</Link>
              <Link href="/graphics">Graphics</Link>
              <Link href="/about">About</Link>
              <Link href="/resume">Resume</Link>
            </div>

            <div className="mn-footer-col">
              <p className="mn-footer-col-label">Socials</p>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={PROFILE.resumePdf} target="_blank" rel="noopener noreferrer">
                Resume PDF
              </a>
              <Link href="/voss" title="Preserved earlier portfolio edition">
                Previous Edition
              </Link>
            </div>
          </div>
        </div>

        <div className="mn-footer-divider" />

        <div className="mn-footer-bottom">
          <p>&copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved</p>
          <p>{PROFILE.role} &middot; {PROFILE.location}</p>
        </div>
      </div>
    </footer>
    <BackToTopButton />
    </>
  );
}
