'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Container from './Container';
import { EASE_EDITORIAL } from './Motion';

const NAV_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/#contact' },
];

export default function Header() {
  const pathname = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const isActive = (href) => {
    if (href === '/work') return pathname === '/work' || pathname.startsWith('/work/') || pathname.startsWith('/projects/');
    if (href === '/about') return pathname === '/about';
    if (href === '/resume') return pathname === '/resume';
    return false;
  };

  return (
    <header className="pf-header">
      <Container>
        <div className="pf-header-inner">
          <Link href="/" className="pf-brand">
            Sheelash Bhadoriya
          </Link>

          <nav className="pf-nav-desktop" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`pf-nav-link ${active ? 'is-active' : ''}`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="pf-nav-indicator"
                      className="pf-nav-indicator"
                      transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="pf-nav-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="pf-nav-mobile"
          >
            <Container>
              <nav className="pf-nav-mobile-list" aria-label="Mobile navigation">
                {NAV_LINKS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`pf-nav-mobile-link ${active ? 'is-active' : ''}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
