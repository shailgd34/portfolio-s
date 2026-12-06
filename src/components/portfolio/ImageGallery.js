import React from 'react';
import CaseStudyImage from './CaseStudyImage';

export default function ImageGallery({ images = [], columns = 2 }) {
  if (!images || images.length === 0) return null;
  return (
    <div
      className={`pf-cs-gallery ${
        columns === 1 ? 'pf-cs-gallery--1' : 'pf-cs-gallery--2'
      }`}
    >
      {images.map((item, idx) => (
        <div key={idx} className="pf-cs-gallery-item">
          {item.title && <h3 className="pf-cs-gallery-title">{item.title}</h3>}
          <CaseStudyImage
            src={item.src}
            alt={item.title || item.caption}
            caption={item.caption}
          />
        </div>
      ))}
    </div>
  );
}
