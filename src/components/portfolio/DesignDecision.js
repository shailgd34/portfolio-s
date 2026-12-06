import React from 'react';
import CaseStudyImage from './CaseStudyImage';
import { FadeIn } from './Motion';

export default function DesignDecision({ decision, index = 0 }) {
  return (
    <FadeIn delay={0.05}>
      <article className="pf-decision">
        <div className="pf-decision-head">
          <span className="pf-decision-idx">Decision 0{index + 1}</span>
          <h3 className="pf-decision-title">{decision.title}</h3>
        </div>

        <div className="pf-decision-grid">
          <div className="pf-decision-point">
            <h4>What the problem was</h4>
            <p>{decision.problem}</p>
          </div>
          <div className="pf-decision-point">
            <h4>What I designed</h4>
            <p>{decision.decision}</p>
          </div>
          <div className="pf-decision-point">
            <h4>Why &amp; how it helped</h4>
            <p>{decision.why}</p>
          </div>
        </div>

        {decision.image && (
          <CaseStudyImage
            src={decision.image}
            alt={decision.title}
            caption={decision.caption}
            className="pf-decision-media"
          />
        )}
      </article>
    </FadeIn>
  );
}
