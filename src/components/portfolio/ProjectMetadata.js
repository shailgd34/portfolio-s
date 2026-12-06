import React from 'react';
import { FadeIn } from './Motion';

export default function ProjectMetadata({ items = [] }) {
  if (!items || items.length === 0) return null;
  return (
    <FadeIn delay={0.08}>
      <dl className="pf-cs-meta-grid">
        {items.map((item) => (
          <div key={item.label} className="pf-cs-meta-cell">
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </FadeIn>
  );
}
