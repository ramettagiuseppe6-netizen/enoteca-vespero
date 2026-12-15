import React, { useRef, useState } from 'react';
import { TASTING_BOTTLE_COLORS, type TastingOption } from '../data/enoteca';
import type { SiteTranslation } from '../data/translations';
import { LivingPhoto } from './LivingPhoto';

interface TastingSectionProps {
  copy: SiteTranslation['tasting'];
  onRequestTasting: (summary: string) => void;
}

export const TastingSection: React.FC<TastingSectionProps> = ({ copy, onRequestTasting }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [option, setOption] = useState<TastingOption>({
    glasses: '3',
    theme: 'territori',
    setting: 'banco',
  });

  const themeInfo = copy.themes[option.theme];
  const glassCount = option.glasses === '3' ? 3 : 5;
  const visibleBottles = TASTING_BOTTLE_COLORS[option.theme].slice(0, glassCount);

  const handleRequest = () => {
    const settingLabel = option.setting === 'banco' ? copy.optBar.toLowerCase() : copy.optTable.toLowerCase();
    onRequestTasting(copy.summaryPrefix(glassCount, themeInfo.label, settingLabel));
  };

  return (
    <>
      <div className="dusk-band" aria-hidden="true">
        <div className="dusk-band-half" />
        <div className="dusk-band-half" data-tone-threshold="dark" />
      </div>
      <section
        ref={sectionRef}
        id="degustazioni"
        className="tasting-sec"
        aria-labelledby="tasting-heading"
      >
        <div className="tasting-photo-wrap">
          <LivingPhoto
            src="/images/vespero-mescita.jpg"
            alt={copy.imgAlt}
            width={1344}
            height={756}
            loading="lazy"
            className="tasting-photo"
            variant="evening"
            sectionRef={sectionRef}
          />
        </div>

        <div className="builder">
          <h2 id="tasting-heading" className="display">
            {copy.headingLine1}
            <br />
            {copy.headingLine2}
          </h2>
          <p className="builder-line">{copy.lead}</p>

          <div className="crate" aria-live="polite">
            <div className="crate-bottles" key={`${option.glasses}-${option.theme}`}>
              {visibleBottles.map((color, idx) => (
                <div
                  key={`${option.theme}-${idx}`}
                  className="crate-bottle-dot"
                  style={{
                    backgroundColor: color,
                    animationDelay: `${idx * 45}ms`,
                  }}
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="crate-caption">
              <strong>
                {glassCount} {copy.glassesUnit} · {themeInfo.label}
              </strong>{' '}
              ({option.setting === 'banco' ? copy.atBar : copy.privateTable}). {themeInfo.detail}
            </p>
          </div>

          <div className="seg-group">
            <span className="seg-label" id="label-calici">
              {copy.labelGlasses}
            </span>
            <div className="seg" role="group" aria-labelledby="label-calici">
              <button
                type="button"
                aria-pressed={option.glasses === '3'}
                onClick={() => setOption((prev) => ({ ...prev, glasses: '3' }))}
              >
                {copy.optThree}
              </button>
              <button
                type="button"
                aria-pressed={option.glasses === '5'}
                onClick={() => setOption((prev) => ({ ...prev, glasses: '5' }))}
              >
                {copy.optFive}
              </button>
            </div>
          </div>

          <div className="seg-group">
            <span className="seg-label" id="label-carattere">
              {copy.labelTheme}
            </span>
            <div className="seg" role="group" aria-labelledby="label-carattere">
              <button
                type="button"
                aria-pressed={option.theme === 'territori'}
                onClick={() => setOption((prev) => ({ ...prev, theme: 'territori' }))}
              >
                {copy.optTerritories}
              </button>
              <button
                type="button"
                aria-pressed={option.theme === 'macerati'}
                onClick={() => setOption((prev) => ({ ...prev, theme: 'macerati' }))}
              >
                {copy.optSkinContact}
              </button>
              <button
                type="button"
                aria-pressed={option.theme === 'riserve'}
                onClick={() => setOption((prev) => ({ ...prev, theme: 'riserve' }))}
              >
                {copy.optOldVintages}
              </button>
            </div>
          </div>

          <div className="seg-group">
            <span className="seg-label" id="label-posto">
              {copy.labelPlace}
            </span>
            <div className="seg" role="group" aria-labelledby="label-posto">
              <button
                type="button"
                aria-pressed={option.setting === 'banco'}
                onClick={() => setOption((prev) => ({ ...prev, setting: 'banco' }))}
              >
                {copy.optBar}
              </button>
              <button
                type="button"
                aria-pressed={option.setting === 'tavolo'}
                onClick={() => setOption((prev) => ({ ...prev, setting: 'tavolo' }))}
              >
                {copy.optTable}
              </button>
            </div>
          </div>

          <button type="button" className="btn btn-wine btn-lg" onClick={handleRequest}>
            {copy.cta}
          </button>
        </div>
      </section>
    </>
  );
};
