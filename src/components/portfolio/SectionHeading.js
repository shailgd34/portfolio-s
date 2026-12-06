import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  serif = true,
  className = '',
}) {
  return (
    <div className={`pf-section-heading ${className}`}>
      {eyebrow && <p className="pf-eyebrow">{eyebrow}</p>}
      <h2 className={`pf-h-section ${serif ? 'pf-serif' : ''}`}>{title}</h2>
      {description && <p className="pf-section-desc">{description}</p>}
    </div>
  );
}
