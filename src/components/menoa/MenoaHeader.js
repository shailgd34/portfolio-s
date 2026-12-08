'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import MenoaButton, { MenoaChatIcon } from './MenoaButton';
import { PROFILE } from '@/data/portfolioContent';

const NAV_LINKS = [
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Work', href: '/work' },
  { label: 'Graphics', href: '/graphics' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume' },
];

export default function MenoaHeader({ editorial = false }) {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={`mn-header ${scrolled || open ? 'is-scrolled' : ''}`}>
      <div className={editorial ? 'mn-container mn-container--editorial' : 'mn-container'}>
        <div className="mn-header-inner">
          <Link href="/" className="mn-brand">
            <img
              src={PROFILE.portrait}
              alt={PROFILE.name}
              className="mn-brand-avatar"
            />
            <span className="mn-brand-text">
              <strong>{PROFILE.brandMark}</strong>
              <span>Based in Indore &middot; IST</span>
            </span>
          </Link>

          <nav className="mn-nav" aria-label="Primary navigation">
            <div className="mn-nav-links">
              {NAV_LINKS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href === '/work' &&
                    (pathname.startsWith('/work/') || pathname.startsWith('/projects/'))) ||
                  (item.href === '/graphics' && pathname.startsWith('/graphic-design')) ||
                  (item.href === '/about' && pathname.startsWith('/about-me'));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`mn-nav-link ${isActive ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <MenoaButton
              href="https://wa.me/919516372235"
              external
              label="Let's chat"
              variant="secondary"
              icon={<MenoaChatIcon size={20} />}
            />
          </nav>

          <button
            type="button"
            className="mn-burger"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((p) => !p)}
          >
            <span className={`mn-burger-line ${open ? 'is-open-1' : ''}`} />
            <span className={`mn-burger-line ${open ? 'is-open-2' : ''}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mn-mobile-menu"
          >
            <div className={editorial ? 'mn-container mn-container--editorial' : 'mn-container'}>
              <nav className="mn-mobile-nav" aria-label="Mobile navigation">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="mn-mobile-link"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <div style={{ marginTop: 20 }}>
                  <MenoaButton
                    href="/contact"
                    label="Let's chat"
                    variant="secondary"
                    icon={<MenoaChatIcon size={20} />}
                  />
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
