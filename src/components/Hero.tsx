import React, { useRef } from 'react';
import type { SiteTranslation } from '../data/translations';
import { LivingPhoto } from './LivingPhoto';

interface HeroProps {
  copy: SiteTranslation['hero'];
}

export const Hero: React.FC<HeroProps> = ({ copy }) => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} id="top" className="hero" aria-labelledby="hero-heading">
      <div className="hero-photo-wrap">
        <LivingPhoto
          src="/images/hero-enoteca.jpg"
          alt={copy.imgAlt}
          width={1344}
          height={756}
          fetchPriority="high"
          className="hero-photo"
          variant="hero"
          sectionRef={sectionRef}
        />
      </div>

      <div className="hero-copy">
        <h1 id="hero-heading" className="display hero-title">
          <span>{copy.line1}</span>
          <span>{copy.line2}</span>
          <span>{copy.line3}</span>
        </h1>
        <p className="hero-line">{copy.sub}</p>
        <div className="hero-actions">
          <a href="#catalogo" className="btn btn-ink">
            {copy.ctaCatalog}
          </a>
          <a href="#storia" className="btn btn-ghost">
            {copy.ctaStory}
          </a>
        </div>
      </div>

      <p className="hero-foot">{copy.footNote}</p>
    </section>
  );
};
