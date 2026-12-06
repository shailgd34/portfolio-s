import React from 'react';
import { FadeIn } from './Motion';

export default function CaseStudyImage({ src, alt, caption, className = '' }) {
  if (!src) return null;
  return (
    <FadeIn>
      <figure className={`pf-cs-figure ${className}`}>
        <div className="pf-cs-figure-box">
          <img
            src={src}
            alt={alt || caption || 'Product design screen'}
            loading="lazy"
            decoding="async"
          />
        </div>
        {caption && <figcaption className="pf-cs-caption">{caption}</figcaption>}
      </figure>
    </FadeIn>
  );
}
