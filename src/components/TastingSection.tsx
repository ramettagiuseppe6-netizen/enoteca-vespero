import React, { useRef, useState } from 'react';
import { TASTING_DESCRIPTIONS, type TastingOption } from '../data/enoteca';
import { LivingPhoto } from './LivingPhoto';

interface TastingSectionProps {
  onRequestTasting: (summary: string) => void;
}

export const TastingSection: React.FC<TastingSectionProps> = ({ onRequestTasting }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [option, setOption] = useState<TastingOption>({
    glasses: '3',
    theme: 'territori',
    setting: 'banco',
  });

  const themeInfo = TASTING_DESCRIPTIONS[option.theme];
  const glassCount = option.glasses === '3' ? 3 : 5;
  const visibleBottles = themeInfo.bottleColors.slice(0, glassCount);

  const handleRequest = () => {
    const settingLabel = option.setting === 'banco' ? 'al banco' : 'al tavolo privato';
    const summary = `Richiesta degustazione: percorso ${glassCount} calici (${themeInfo.label}), ${settingLabel}.`;
    onRequestTasting(summary);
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
            alt="Cassetta di bottiglie in legno e due calici di vino rosso illuminati da una candela di sera"
            width={1408}
            height={768}
            loading="lazy"
            className="tasting-photo"
            variant="evening"
            sectionRef={sectionRef}
          />
        </div>

        <div className="builder">
          <h2 id="tasting-heading" className="display">
            Vespero,
            <br />
            la sera.
          </h2>
          <p className="builder-line">
            Ogni sera apriamo bottiglie fuori lista alla mescita. Puoi comporre un percorso su
            misura prima di passare in enoteca.
          </p>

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
                {glassCount} calici · {themeInfo.label}
              </strong>{' '}
              ({option.setting === 'banco' ? 'al banco con il cantiniere' : 'tavolo riservato in sala'}).{' '}
              {themeInfo.detail}
            </p>
          </div>

          <div className="seg-group">
            <span className="seg-label" id="label-calici">
              Calici nel percorso
            </span>
            <div className="seg" role="group" aria-labelledby="label-calici">
              <button
                type="button"
                aria-pressed={option.glasses === '3'}
                onClick={() => setOption((prev) => ({ ...prev, glasses: '3' }))}
              >
                Tre calici
              </button>
              <button
                type="button"
                aria-pressed={option.glasses === '5'}
                onClick={() => setOption((prev) => ({ ...prev, glasses: '5' }))}
              >
                Cinque calici
              </button>
            </div>
          </div>

          <div className="seg-group">
            <span className="seg-label" id="label-carattere">
              Taglio della degustazione
            </span>
            <div className="seg" role="group" aria-labelledby="label-carattere">
              <button
                type="button"
                aria-pressed={option.theme === 'territori'}
                onClick={() => setOption((prev) => ({ ...prev, theme: 'territori' }))}
              >
                Territori
              </button>
              <button
                type="button"
                aria-pressed={option.theme === 'macerati'}
                onClick={() => setOption((prev) => ({ ...prev, theme: 'macerati' }))}
              >
                Macerati
              </button>
              <button
                type="button"
                aria-pressed={option.theme === 'riserve'}
                onClick={() => setOption((prev) => ({ ...prev, theme: 'riserve' }))}
              >
                Vecchie annate
              </button>
            </div>
          </div>

          <div className="seg-group">
            <span className="seg-label" id="label-posto">
              Dove accomodarsi
            </span>
            <div className="seg" role="group" aria-labelledby="label-posto">
              <button
                type="button"
                aria-pressed={option.setting === 'banco'}
                onClick={() => setOption((prev) => ({ ...prev, setting: 'banco' }))}
              >
                Al banco
              </button>
              <button
                type="button"
                aria-pressed={option.setting === 'tavolo'}
                onClick={() => setOption((prev) => ({ ...prev, setting: 'tavolo' }))}
              >
                Tavolo privato
              </button>
            </div>
          </div>

          <button type="button" className="btn btn-wine btn-lg" onClick={handleRequest}>
            Richiedi una degustazione
          </button>
        </div>
      </section>
    </>
  );
};
