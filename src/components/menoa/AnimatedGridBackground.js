'use client';

import React, { useEffect, useRef, useState } from 'react';

const CELL_SLOTS = ['tl', 'tr', 'ml', 'mr', 'bl', 'br'];

export default function AnimatedGridBackground({ className = '' }) {
  const rootRef = useRef(null);
  const [coords, setCoords] = useState({ x: '50%', y: '50%', active: false });

  useEffect(() => {
    const el = rootRef.current;
    const host = el?.parentElement;
    if (!host || typeof window === 'undefined') return undefined;

    const onMove = (e) => {
      const rect = host.getBoundingClientRect();
      setCoords({
        x: `${e.clientX - rect.left}px`,
        y: `${e.clientY - rect.top}px`,
        active: true,
      });
    };
    const onLeave = () => setCoords((c) => ({ ...c, active: false }));

    host.addEventListener('mousemove', onMove, { passive: true });
    host.addEventListener('mouseleave', onLeave);
    return () => {
      host.removeEventListener('mousemove', onMove);
      host.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className={`mn-grid-bg ${className}`.trim()} aria-hidden="true">
      <div className="mn-grid-canvas">
        <div className="mn-grid-lines" />
        <div
          className={`mn-grid-hover-glow ${coords.active ? 'is-active' : ''}`}
          style={{ '--gx': coords.x, '--gy': coords.y }}
        />
        {CELL_SLOTS.map((slot) => (
          <span key={slot} className={`mn-grid-cell mn-grid-cell--${slot}`} />
        ))}
      </div>
    </div>
  );
}
