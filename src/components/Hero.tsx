import React, { useRef } from 'react';
import { ENOTECA_INFO } from '../data/enoteca';
import { LivingPhoto } from './LivingPhoto';

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} id="top" className="hero" aria-labelledby="hero-heading">
      <div className="hero-photo-wrap">
        <LivingPhoto
          src="/images/hero-enoteca.jpg"
          alt="Tre bottiglie di vino artigianale e due calici illuminati dal sole su un bancone di zinco"
          width={1408}
          height={768}
          fetchPriority="high"
          className="hero-photo"
          variant="hero"
          sectionRef={sectionRef}
        />
      </div>

      <div className="hero-copy">
        <h1 id="hero-heading" className="display hero-title">
          <span>Vino vivo,</span>
          <span>senza</span>
          <span>fretta.</span>
        </h1>
        <p className="hero-line">{ENOTECA_INFO.heroSub}</p>
        <div className="hero-actions">
          <a href="#catalogo" className="btn btn-ink">
            Esplora il catalogo
          </a>
          <a href="#storia" className="btn btn-ghost">
            La nostra storia
          </a>
        </div>
      </div>

      <p className="hero-foot">{ENOTECA_INFO.heroNote}</p>
    </section>
  );
};
