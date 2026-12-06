import React from 'react';
import { FadeIn } from './Motion';

export default function ExperienceTimeline({ items, detailed = false }) {
  return (
    <div className="pf-timeline">
      {items.map((item, idx) => (
        <FadeIn key={item.id || idx} delay={idx * 0.05}>
          <article className="pf-timeline-row">
            <div className="pf-timeline-left">
              <p className="pf-timeline-period">{item.period}</p>
              {item.location && (
                <p className="pf-timeline-loc">{item.location}</p>
              )}
            </div>

            <div className="pf-timeline-right">
              <h3 className="pf-timeline-role">{item.role}</h3>
              <p className="pf-timeline-company">{item.company}</p>
              <p className="pf-timeline-summary">{item.summary}</p>

              {detailed && Array.isArray(item.highlights) && item.highlights.length > 0 && (
                <ul className="pf-timeline-list">
                  {item.highlights.map((h, hIdx) => (
                    <li key={hIdx}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        </FadeIn>
      ))}
    </div>
  );
}
