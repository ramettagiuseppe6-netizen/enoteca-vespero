import React, { useEffect, useRef, useState } from 'react';
import type { SiteTranslation } from '../data/translations';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';

interface StorySectionProps {
  copy: SiteTranslation['story'];
}

const RELIEF_WIDTH = 600;
const RELIEF_HEIGHT = 122;

const TOPO_NODES = [
  { x: 112, y: 24, labelX: 112, labelY: 43, label: 'Etna' },
  { x: 256, y: 66, labelX: 256, labelY: 50, label: 'Contrade' },
  { x: 406, y: 86, labelX: 406, labelY: 70, label: 'Cantina' },
  { x: 526, y: 92, labelX: 526, labelY: 76, label: 'Riposto' },
];

const TOPO_PATH =
  'M 18 96 L 78 36 Q 98 18, 112 24 Q 126 30, 146 42 C 194 56, 224 62, 256 66 C 312 73, 356 81, 406 86 C 454 90, 490 92, 526 92 L 582 92';

export const StorySection: React.FC<StorySectionProps> = ({ copy }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaColRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [preloadSlides, setPreloadSlides] = useState(false);

  const chapters = copy.chapters;
  const activeChapter = chapters[activeIdx] ?? chapters[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPreloadSlides(true);
          observer.disconnect();
        }
      },
      { rootMargin: '350px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setPrefersReduced(mq.matches);
    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    let rafId: number | null = null;

    const updateDesktopFromScroll = () => {
      rafId = null;
      if (window.innerWidth <= 960) return;

      const targetY = window.innerHeight * 0.46;
      let bestIdx = 0;
      let bestDist = Infinity;

      chapterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIdx((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateDesktopFromScroll);
    };

    updateDesktopFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [chapters.length]);

  const centerMobileStage = () => {
    requestAnimationFrame(() => {
      mediaColRef.current?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: window.innerHeight >= 740 ? 'center' : 'start',
      });
    });
  };

  const goToChapter = (idx: number, openOnMobile = false) => {
    setPreloadSlides(true);
    setActiveIdx(idx);

    if (window.innerWidth > 960) {
      chapterRefs.current[idx]?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'center',
      });
    } else if (openOnMobile) {
      const wasClosed = !mobileOpen;
      setMobileOpen(true);
      if (wasClosed) centerMobileStage();
    }
  };

  const handleDotSelect = (idx: number) => {
    goToChapter(idx, true);
  };

  const handleMountainToggle = () => {
    setPreloadSlides(true);
    setMobileOpen((prev) => {
      const next = !prev;
      if (next && window.innerWidth <= 960) {
        centerMobileStage();
      }
      return next;
    });
  };

  const handleStep = (dir: -1 | 1) => {
    const nextIdx = (activeIdx + dir + chapters.length) % chapters.length;
    goToChapter(nextIdx, true);
  };

  const activeNode = TOPO_NODES[activeIdx] ?? TOPO_NODES[0];

  return (
    <section ref={sectionRef} id="storia" className="story-sec" aria-labelledby="story-heading">
      <div className="story-layout">
        <div className="story-intro">
          <p className="story-kicker">{copy.kicker}</p>
          <h2 id="story-heading" className="display story-heading">
            {copy.heading}
          </h2>
          <p className="story-lead">{copy.lead}</p>
          <p className="story-paragraph">{copy.paragraph}</p>
        </div>

        <div className="story-mobile-track">
          <div ref={mediaColRef} className="story-media-col">
            <div className="story-relief">
              <div className="story-relief-stage">
                <svg
                  viewBox={`0 0 ${RELIEF_WIDTH} ${RELIEF_HEIGHT}`}
                  fill="none"
                  className="story-relief-svg"
                  aria-hidden="true"
                >
                  <path
                    d="M 462 103 Q 478 99, 494 103 T 526 103 T 558 103 T 586 103"
                    stroke="currentColor"
                    strokeOpacity="0.22"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M 484 110 Q 500 107, 516 110 T 548 110 T 578 110"
                    stroke="currentColor"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                  />

                  <path
                    d={TOPO_PATH}
                    stroke="currentColor"
                    strokeOpacity="0.2"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />

                  <path
                    d={TOPO_PATH}
                    pathLength={1}
                    stroke="#8F4808"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    style={{
                      strokeDasharray: 1,
                      strokeDashoffset: 1 - activeChapter.pathProgress,
                      transition: prefersReduced
                        ? 'none'
                        : 'stroke-dashoffset 0.75s cubic-bezier(0.22, 0.8, 0.24, 1)',
                    }}
                  />

                  {TOPO_NODES.map((node, idx) => {
                    const isSelected = idx === activeIdx;
                    const isPassed = idx <= activeIdx;
                    return (
                      <g key={node.label}>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isSelected ? 8.5 : 7}
                          fill="transparent"
                          stroke="#8F4808"
                          strokeOpacity={isSelected ? 0.35 : 0.22}
                          strokeWidth="1"
                        />
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isPassed ? 4.2 : 3.5}
                          fill={isPassed ? '#8F4808' : '#F1EEE8'}
                          stroke="#8F4808"
                          strokeWidth="1.6"
                        />
                        <text
                          x={node.labelX}
                          y={node.labelY}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight={isSelected ? '700' : '500'}
                          fill={isSelected ? '#8F4808' : 'currentColor'}
                          fillOpacity={isSelected ? 1 : 0.56}
                        >
                          {chapters[idx]?.index ?? `0${idx + 1}`}
                        </text>
                      </g>
                    );
                  })}

                  <g
                    style={{
                      transform: `translate(${activeNode.x}px, ${activeNode.y}px)`,
                      transition: prefersReduced
                        ? 'none'
                        : 'transform 0.75s cubic-bezier(0.22, 0.8, 0.24, 1)',
                    }}
                  >
                    <circle r="11" fill="#D98A3D" fillOpacity="0.28" />
                    <circle r="4.8" fill="#D98A3D" stroke="#1B1A1C" strokeWidth="1.2" />
                  </g>
                </svg>

                {/* Mobile background tap surface to reveal/hide the Etna journey */}
                <button
                  type="button"
                  className="story-relief-canvas-btn"
                  aria-expanded={mobileOpen}
                  aria-controls="story-mobile-stage"
                  aria-label={mobileOpen ? copy.closeJourney : copy.openJourney}
                  onClick={handleMountainToggle}
                />

                {/* Interactive stage dots aligned over TOPO_NODES (mobile + desktop) */}
                {TOPO_NODES.map((node, idx) => {
                  const ch = chapters[idx];
                  const isSelected = idx === activeIdx;
                  return (
                    <button
                      key={node.label}
                      type="button"
                      className="story-relief-dot-btn"
                      data-active={isSelected ? 'true' : 'false'}
                      style={{
                        left: `${(node.x / RELIEF_WIDTH) * 100}%`,
                        top: `${(node.y / RELIEF_HEIGHT) * 100}%`,
                      }}
                      aria-label={`${ch?.index ?? idx + 1} · ${ch?.place ?? node.label}`}
                      aria-pressed={isSelected}
                      onClick={() => handleDotSelect(idx)}
                    />
                  );
                })}
              </div>

              <div className="story-relief-labels">
                <span>{copy.peakLabel}</span>
                <span className="story-relief-active">{activeChapter.place}</span>
                <span>{copy.harborLabel}</span>
              </div>

              <div className="story-relief-mobile-bar">
                <span className="story-relief-mobile-hint">
                  {mobileOpen
                    ? `${activeChapter.index} · ${activeChapter.place}`
                    : copy.exploreHint}
                </span>
                <button
                  type="button"
                  className="story-relief-toggle-btn"
                  aria-expanded={mobileOpen}
                  aria-controls="story-mobile-stage"
                  onClick={handleMountainToggle}
                >
                  {mobileOpen ? copy.closeJourney : copy.openJourney}
                </button>
              </div>
            </div>

            <div
              id="story-mobile-stage"
              className="story-drawer"
              data-open={mobileOpen ? 'true' : 'false'}
            >
              <div
                className="story-carousel"
                role="region"
                aria-roledescription="carousel"
                aria-label={copy.carouselAria}
              >
                <div className="story-photo-frame">
                  {chapters.map((chapter, idx) => {
                    const shouldRender = idx === activeIdx || preloadSlides;
                    if (!shouldRender) return null;
                    return (
                      <img
                        key={chapter.index}
                        src={chapter.image}
                        alt={chapter.imageAlt}
                        width={1152}
                        height={864}
                        loading="lazy"
                        decoding="async"
                        className="story-slide-img"
                        data-active={idx === activeIdx ? 'true' : 'false'}
                      />
                    );
                  })}

                  <div className="story-slide-caption">
                    <span className="story-slide-place">{activeChapter.place}</span>
                    <span className="story-slide-count num">
                      {activeChapter.index} / 0{chapters.length}
                    </span>
                  </div>
                </div>

                <div className="story-carousel-bar">
                  <div className="story-carousel-nav">
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => handleStep(-1)}
                      aria-label={copy.prevBtn}
                    >
                      <ChevronLeftIcon />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => handleStep(1)}
                      aria-label={copy.nextBtn}
                    >
                      <ChevronRightIcon />
                    </button>
                  </div>

                  <span className="story-scroll-hint">{copy.scrollHint}</span>

                  <button
                    type="button"
                    className="story-mobile-close"
                    onClick={() => setMobileOpen(false)}
                    aria-label={copy.closeJourney}
                  >
                    <CloseIcon />
                    <span>{copy.closeJourney}</span>
                  </button>
                </div>
              </div>

              {/* Mobile-only single-chapter card revealed on demand */}
              <div className="story-mobile-chapter" aria-live="polite">
                <div key={activeChapter.index} className="story-mobile-chapter-card">
                  <div className="story-mobile-chapter-head">
                    <span className="story-chapter-idx num">{activeChapter.index}</span>
                    <span className="story-chapter-place">{activeChapter.place}</span>
                  </div>
                  <h3 className="story-mobile-chapter-title">{activeChapter.title}</h3>
                  <p className="story-mobile-chapter-desc">{activeChapter.body}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ol className="story-chapters" aria-label={copy.chaptersAria}>
          {chapters.map((chapter, idx) => {
            const isActive = idx === activeIdx;
            return (
              <li
                key={chapter.index}
                ref={(el) => {
                  chapterRefs.current[idx] = el;
                }}
                className="story-chapter"
                data-active={isActive ? 'true' : 'false'}
              >
                <button
                  type="button"
                  className="story-chapter-btn"
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => goToChapter(idx)}
                >
                  <span className="story-chapter-idx num">{chapter.index}</span>
                  <span className="story-chapter-text">
                    <span className="story-chapter-place">{chapter.place}</span>
                    <span className="story-chapter-title">{chapter.title}</span>
                    <span className="story-chapter-desc">{chapter.body}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
