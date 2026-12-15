import React, { useCallback, useEffect, useRef } from 'react';
import { WINE_CATEGORIES, type WineBottle, type WineCategory } from '../data/wines';
import { BottleArtwork } from './BottleArtwork';

interface CatalogSectionProps {
  wines: WineBottle[];
  selectedCategory: 'Tutte' | WineCategory;
  onSelectCategory: (cat: 'Tutte' | WineCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectWine: (wine: WineBottle) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  wines,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onSelectWine,
}) => {
  const ledgeRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const rafRef = useRef<number | null>(null);

  const resetLighting = useCallback(() => {
    const ledgeEl = ledgeRef.current;
    if (ledgeEl) {
      ledgeEl.style.setProperty('--lampx', '50%');
      ledgeEl.style.setProperty('--sheen', '#D98A3D');
    }
    slotRefs.current.forEach((slotEl) => {
      if (!slotEl) return;
      slotEl.style.setProperty('--lit', '0');
      slotEl.style.setProperty('--lx', '50');
      slotEl.style.setProperty('--ly', '50');
      slotEl.style.setProperty('--hx', '50');
      slotEl.style.setProperty('--cx', '0px');
      slotEl.style.setProperty('--cs', '1');
    });
  }, []);

  useEffect(() => {
    resetLighting();
  }, [wines, resetLighting]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const updateLightingFromPoint = useCallback(
    (clientX: number, clientY: number) => {
      const ledgeEl = ledgeRef.current;
      if (!ledgeEl) return;

      const ledgeRect = ledgeEl.getBoundingClientRect();
      const lampPx = Math.max(0, Math.min(ledgeRect.width, clientX - ledgeRect.left));
      ledgeEl.style.setProperty('--lampx', `${lampPx.toFixed(1)}px`);

      let strongestLit = 0;
      let strongestColor = '#D98A3D';

      wines.forEach((wine, idx) => {
        const slotEl = slotRefs.current[idx];
        if (!slotEl) return;

        const rect = slotEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height * 0.52;
        const dx = clientX - centerX;
        const dy = clientY - centerY;
        const dist = Math.hypot(dx, dy * 0.55);
        const radius = Math.max(210, rect.width * 2.1);

        const rawLit = Math.max(0, 1 - dist / radius);
        const lit = Math.pow(rawLit, 1.35);

        const lx = Math.max(10, Math.min(90, 50 + (dx / Math.max(rect.width, 1)) * 45));
        const ly = Math.max(15, Math.min(85, 50 + (dy / Math.max(rect.height, 1)) * 35));
        const hx = Math.max(20, Math.min(80, 50 + (dx / Math.max(rect.width, 1)) * 34));
        const castX = Math.max(-28, Math.min(28, -dx * 0.22));
        const castScale = 1 + lit * 0.34;

        slotEl.style.setProperty('--lit', lit.toFixed(3));
        slotEl.style.setProperty('--lx', lx.toFixed(1));
        slotEl.style.setProperty('--ly', ly.toFixed(1));
        slotEl.style.setProperty('--hx', hx.toFixed(1));
        slotEl.style.setProperty('--cx', `${castX.toFixed(1)}px`);
        slotEl.style.setProperty('--cs', castScale.toFixed(3));

        if (lit > strongestLit) {
          strongestLit = lit;
          strongestColor = wine.glowColor;
        }
      });

      if (strongestLit > 0.08) {
        ledgeEl.style.setProperty('--sheen', strongestColor);
      }
    },
    [wines]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const { clientX, clientY } = e;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      updateLightingFromPoint(clientX, clientY);
    });
  };

  const handleFocusSlot = (index: number, wine: WineBottle) => {
    const slotEl = slotRefs.current[index];
    const ledgeEl = ledgeRef.current;
    if (!slotEl || !ledgeEl) return;

    const ledgeRect = ledgeEl.getBoundingClientRect();
    const slotRect = slotEl.getBoundingClientRect();
    const lampPx = slotRect.left + slotRect.width / 2 - ledgeRect.left;

    ledgeEl.style.setProperty('--lampx', `${lampPx.toFixed(1)}px`);
    ledgeEl.style.setProperty('--sheen', wine.glowColor);

    slotRefs.current.forEach((el, idx) => {
      if (!el) return;
      const isActive = idx === index;
      el.style.setProperty('--lit', isActive ? '1' : '0');
      el.style.setProperty('--lx', '50');
      el.style.setProperty('--ly', '48');
      el.style.setProperty('--hx', '50');
      el.style.setProperty('--cx', '0px');
      el.style.setProperty('--cs', isActive ? '1.3' : '1');
    });
  };

  const handleReset = () => {
    onSelectCategory('Tutte');
    onSearchChange('');
  };

  return (
    <section id="catalogo" className="ledge-sec" aria-labelledby="catalog-heading">
      <div className="ledge-head">
        <h2 id="catalog-heading" className="display">
          Il catalogo
        </h2>
        <p>
          Otto bottiglie sul banco questo mese, da produttori che lavorano in vigna senza
          forzature. Seleziona una bottiglia per aprire la scheda di cantina.
        </p>
      </div>

      <div className="catalog-controls">
        <div className="filter-pills" role="group" aria-label="Filtra per tipologia di vino">
          {WINE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className="filter-pill"
              aria-pressed={selectedCategory === category}
              onClick={() => onSelectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="catalog-search-wrap">
          <label htmlFor="catalog-search-input" className="sr-only">
            Cerca per nome, vitigno, cantina o zona
          </label>
          <input
            id="catalog-search-input"
            type="search"
            className="catalog-search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cerca vitigno, zona, cantina..."
          />
        </div>
      </div>

      {wines.length === 0 ? (
        <div className="catalog-empty" role="status">
          <h3>Nessuna bottiglia trovata</h3>
          <p>
            Non ci sono etichette in mensola che corrispondono alla ricerca corrente. Puoi
            azzerare i filtri per rivedere tutta la selezione.
          </p>
          <button type="button" className="btn btn-ink" onClick={handleReset}>
            Mostra tutte le etichette
          </button>
        </div>
      ) : (
        <div className="ledge-wrap">
          <div className="ledge-scroll">
            <div
              ref={ledgeRef}
              className="ledge"
              onPointerMove={handlePointerMove}
              onPointerLeave={resetLighting}
              style={
                {
                  '--cols': wines.length,
                } as React.CSSProperties
              }
            >
              <div className="ledge-shelf" aria-hidden="true" />

              {wines.map((wine, index) => (
                <button
                  key={wine.id}
                  ref={(el) => {
                    slotRefs.current[index] = el;
                  }}
                  type="button"
                  className="slot"
                  style={{ '--slot-glow': wine.glowColor } as React.CSSProperties}
                  onFocus={() => handleFocusSlot(index, wine)}
                  onBlur={resetLighting}
                  onClick={() => onSelectWine(wine)}
                  aria-label={`${wine.name}, ${wine.appellation} ${wine.vintage}. Apri scheda tecnica`}
                >
                  <div className="bottle-stage">
                    <div className="bottle-throw" aria-hidden="true" />
                    <div className="bottle-shade" aria-hidden="true" />
                    <div className="bottle-svg-wrap">
                      <BottleArtwork wine={wine} />
                    </div>
                  </div>

                  <span className="talker">
                    <span className="talker-name">{wine.name}</span>
                    <span className="talker-meta">
                      {wine.appellation} · {wine.vintage}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
