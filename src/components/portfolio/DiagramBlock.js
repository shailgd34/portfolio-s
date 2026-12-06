import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FadeIn } from './Motion';

export default function DiagramBlock({
  label,
  iaPillars = [],
  flowTitle,
  flowSteps = [],
}) {
  return (
    <FadeIn>
      <div className="pf-diagram-wrap">
        {label && <p className="pf-diagram-label">{label}</p>}

        {iaPillars.length > 0 && (
          <div className="pf-ia-block">
            <h3 className="pf-diagram-subhead">Information Architecture</h3>
            <div className="pf-ia-grid">
              {iaPillars.map((pillar, idx) => (
                <div key={idx} className="pf-ia-col">
                  <h4>{pillar.pillar}</h4>
                  <ul>
                    {pillar.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {flowSteps.length > 0 && (
          <div className="pf-flow-block">
            <h3 className="pf-diagram-subhead">
              {flowTitle || 'Primary User Flow'}
            </h3>
            <div className="pf-flow-row" role="list">
              {flowSteps.map((s, idx) => (
                <React.Fragment key={idx}>
                  <div className="pf-flow-node" role="listitem">
                    <span className="pf-flow-step">{s.step}</span>
                    <h4>{s.title}</h4>
                    <p>{s.detail}</p>
                  </div>
                  {idx < flowSteps.length - 1 && (
                    <span className="pf-flow-arrow" aria-hidden="true">
                      <ArrowRight size={16} strokeWidth={1.75} />
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </FadeIn>
  );
}
