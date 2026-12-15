import React, { useEffect, useRef, useState } from 'react';
import type { SiteTranslation } from '../data/translations';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface StorySectionProps {
  copy: SiteTranslation['story'];
}

const TOPO_NODES = [
  { x: 112, y: 24, label: 'Etna' },
  { x: 256, y: 66, label: 'Contrade' },
  { x: 406, y: 86, label: 'Cantina' },
  { x: 526, y: 92, label: 'Riposto' },
];

const TOPO_PATH =
  'M 18 96 L 78 36 Q 98 18, 112 24 Q 126 30, 146 42 C 194 56, 224 62, 256 66 C 312 73, 356 81, 406 86 C 454 90, 490 92, 526 92 L 582 92';

export const StorySection: React.FC<StorySectionProps> = ({ copy }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mediaColRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [activeIdx, setActiveIdx] = useState(0);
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

    const updateFromScroll = () => {
      rafId = null;
      const isMobile = window.innerWidth <= 960;

      if (isMobile) {
        const trackEl = mobileTrackRef.current;
        const mediaEl = mediaColRef.current;
        if (!trackEl || !mediaEl) return;

        const trackRect = trackEl.getBoundingClientRect();
        const mediaHeight = mediaEl.getBoundingClientRect().height;
        const travel = Math.max(1, trackRect.height - mediaHeight - 74);
        const raw = (74 - trackRect.top) / travel;
        const clamped = Math.max(0, Math.min(0.9999, raw));
        const nextIdx = Math.min(chapters.length - 1, Math.floor(clamped * chapters.length));

        setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
        return;
      }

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
      rafId = requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [chapters.length]);

  const goToChapter = (idx: number) => {
    setActiveIdx(idx);

    if (window.innerWidth > 960) {
      chapterRefs.current[idx]?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'center',
      });
    } else {
      const trackEl = mobileTrackRef.current;
      const mediaEl = mediaColRef.current;
      if (!trackEl || !mediaEl) return;

      const trackRect = trackEl.getBoundingClientRect();
      const mediaHeight = mediaEl.getBoundingClientRect().height;
      const travel = Math.max(1, trackRect.height - mediaHeight - 74);
      const targetProgress = (idx + 0.35) / chapters.length;
      const targetTop = window.scrollY + trackRect.top - 74 + targetProgress * travel;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    }
  };

  const handleStep = (dir: -1 | 1) => {
    const nextIdx = (activeIdx + dir + chapters.length) % chapters.length;
    goToChapter(nextIdx);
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

        <div ref={mobileTrackRef} className="story-mobile-track">
          <div ref={mediaColRef} className="story-media-col">
            <div className="story-relief" aria-hidden="true">
              <svg viewBox="0 0 600 112" fill="none" className="story-relief-svg">
                <path
                  d="M 462 101 Q 478 97, 494 101 T 526 101 T 558 101 T 586 101"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                />
                <path
                  d="M 484 107 Q 500 104, 516 107 T 548 107 T 578 107"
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

                {TOPO_NODES.map((node, idx) => (
                  <circle
                    key={node.label}
                    cx={node.x}
                    cy={node.y}
                    r={idx <= activeIdx ? 4 : 3}
                    fill={idx <= activeIdx ? '#8F4808' : '#F1EEE8'}
                    stroke="#8F4808"
                    strokeWidth="1.5"
                  />
                ))}

                <g
                  style={{
                    transform: `translate(${activeNode.x}px, ${activeNode.y}px)`,
                    transition: prefersReduced
                      ? 'none'
                      : 'transform 0.75s cubic-bezier(0.22, 0.8, 0.24, 1)',
                  }}
                >
                  <circle r="10" fill="#D98A3D" fillOpacity="0.26" />
                  <circle r="4.5" fill="#D98A3D" stroke="#1B1A1C" strokeWidth="1.2" />
                </g>
              </svg>
              <div className="story-relief-labels">
                <span>{copy.peakLabel}</span>
                <span className="story-relief-active">{activeChapter.place}</span>
                <span>{copy.harborLabel}</span>
              </div>
            </div>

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
              </div>
            </div>

            {/* Mobile-only progressive single-chapter stage */}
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
