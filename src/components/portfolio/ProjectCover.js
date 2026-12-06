'use client';

import React, { useState } from 'react';

export default function ProjectCover({
  src,
  fallbackSrc,
  alt,
  ratio = '4 / 3',
  priority = false,
  className = '',
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc || '');

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    }
  };

  return (
    <div
      className={`pf-cover-frame ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {currentSrc ? (
        <img
          src={currentSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={handleError}
          className="pf-cover-img"
        />
      ) : (
        <div className="pf-cover-fallback">
          <span>Preview unavailable</span>
        </div>
      )}
    </div>
  );
}
