import React from 'react';
import { FadeIn } from './Motion';

export default function CaseStudySection({
  id,
  number,
  title,
  children,
  wide = false,
}) {
  return (
    <section id={id} className="pf-cs-section">
      <div className={wide ? 'pf-cs-wide-block' : 'pf-cs-reading-block'}>
        <FadeIn>
          <header className="pf-cs-sec-header">
            {number && <span className="pf-cs-sec-num">{number}</span>}
            <h2 className="pf-h-section pf-serif">{title}</h2>
          </header>
          <div className="pf-cs-sec-body">{children}</div>
        </FadeIn>
      </div>
    </section>
  );
}
