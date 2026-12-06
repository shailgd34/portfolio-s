'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

export default function MenoaSmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (window.__lenis) {
      lenisRef.current = window.__lenis;
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;
    window.__ltLenis = lenis;
    document.documentElement.classList.add('lenis');

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const onAnchorClick = (e) => {
      const anchor = e.target?.closest?.('a[href*="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      const hashIndex = href.indexOf('#');
      if (hashIndex === -1) return;
      const pathPart = href.slice(0, hashIndex);
      if (pathPart && pathPart !== window.location.pathname) return;
      const id = href.slice(hashIndex + 1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -88 });
      try {
        window.history.pushState(null, '', `#${id}`);
      } catch {
        // Ignore history restrictions
      }
    };

    document.addEventListener('click', onAnchorClick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('click', onAnchorClick);
      lenis.destroy();
      lenisRef.current = null;
      if (window.__lenis === lenis) window.__lenis = null;
      if (window.__ltLenis === lenis) window.__ltLenis = null;
      document.documentElement.classList.remove('lenis');
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current || typeof window === 'undefined') return;
    if (!window.location.hash) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return null;
}
