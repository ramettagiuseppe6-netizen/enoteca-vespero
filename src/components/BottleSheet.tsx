import React, { useEffect, useRef } from 'react';
import { WINE_TRANSLATIONS, type Language, type SiteTranslation } from '../data/translations';
import type { WineBottle } from '../data/wines';
import { BottleArtwork } from './BottleArtwork';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';

interface BottleSheetProps {
  wine: WineBottle | null;
  lang: Language;
  copy: SiteTranslation['sheet'];
  categoryLabel: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onInquireWine: (wine: WineBottle) => void;
  hasMultiple: boolean;
}

export const BottleSheet: React.FC<BottleSheetProps> = ({
  wine,
  lang,
  copy,
  categoryLabel,
  onClose,
  onPrev,
  onNext,
  onInquireWine,
  hasMultiple,
}) => {
  const sheetRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const dragStartYRef = useRef<number | null>(null);
  const dragDeltaYRef = useRef(0);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!wine) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    closeBtnRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') onPrev();
      if (hasMultiple && e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = prevOverflow;
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      previousFocusRef.current?.focus({ preventScroll: true });
    };
  }, [wine, onClose, onPrev, onNext, hasMultiple]);

  if (!wine) return null;

  const localized = WINE_TRANSLATIONS[lang][wine.id] ?? {
    vinification: wine.vinification,
    tastingNote: wine.tastingNote,
    pairing: wine.pairing,
    shelfNote: wine.shelfNote,
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const bodyEl = bodyRef.current;
    if (bodyEl && bodyEl.scrollTop > 0) {
      dragStartYRef.current = null;
      return;
    }
    dragStartYRef.current = e.touches[0].clientY;
    dragDeltaYRef.current = 0;
    if (sheetRef.current) {
      sheetRef.current.style.transition = 'none';
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    if (dragStartYRef.current === null || !sheetRef.current) return;
    const dy = Math.max(0, e.touches[0].clientY - dragStartYRef.current);
    dragDeltaYRef.current = dy;
    sheetRef.current.style.transform = dy > 0 ? `translateY(${dy}px)` : '';
  };

  const handleTouchEnd = () => {
    if (dragStartYRef.current === null || !sheetRef.current) return;
    const sheetEl = sheetRef.current;
    const dy = dragDeltaYRef.current;
    dragStartYRef.current = null;
    dragDeltaYRef.current = 0;

    sheetEl.style.transition = 'transform 0.35s var(--ease)';
    if (dy > 90) {
      sheetEl.style.transform = 'translateY(100%)';
      closeTimerRef.current = window.setTimeout(() => {
        onClose();
      }, 220);
    } else {
      sheetEl.style.transform = '';
    }
  };

  return (
    <>
      <div className="scrim" onClick={onClose} aria-hidden="true" />
      <aside
        ref={sheetRef}
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bottle-sheet-title"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="sheet-grab" aria-hidden="true" />

        <div className="sheet-top">
          <div className="sheet-nav">
            {hasMultiple && (
              <>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={onPrev}
                  aria-label={copy.prevBottle}
                >
                  <ChevronLeftIcon />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={onNext}
                  aria-label={copy.nextBottle}
                >
                  <ChevronRightIcon />
                </button>
              </>
            )}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label={copy.closeSheet}
          >
            <CloseIcon />
          </button>
        </div>

        <div ref={bodyRef} className="sheet-body">
          <div className="sheet-stage" key={wine.id}>
            <BottleArtwork wine={wine} />
          </div>

          <span className="sheet-cat">
            {categoryLabel} · {wine.vintage}
          </span>
          <h2 id="bottle-sheet-title" className="sheet-title">
            {wine.name}
          </h2>
          <p className="sheet-producer">
            {wine.producer} · {wine.appellation}, {wine.region}
          </p>

          <p className="sheet-quote">“{localized.tastingNote}”</p>

          <dl className="sheet-specs">
            <div className="sheet-spec-row">
              <dt>{copy.grape}</dt>
              <dd>{wine.grape}</dd>
            </div>
            <div className="sheet-spec-row">
              <dt>{copy.cellar}</dt>
              <dd>{localized.vinification}</dd>
            </div>
            <div className="sheet-spec-row">
              <dt>{copy.pairing}</dt>
              <dd>{localized.pairing}</dd>
            </div>
            <div className="sheet-spec-row">
              <dt>{copy.serving}</dt>
              <dd className="num">{wine.servingTemp}</dd>
            </div>
            <div className="sheet-spec-row">
              <dt>{copy.note}</dt>
              <dd>{localized.shelfNote}</dd>
            </div>
          </dl>
        </div>

        <div className="sheet-foot">
          <button
            type="button"
            className="btn btn-ink btn-lg"
            onClick={() => onInquireWine(wine)}
          >
            {copy.inquireBtn}
          </button>
          <p className="sheet-foot-note">{copy.footNote}</p>
        </div>
      </aside>
    </>
  );
};
