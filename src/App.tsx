import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BottleSheet } from './components/BottleSheet';
import { CatalogSection } from './components/CatalogSection';
import { ContactSection } from './components/ContactSection';
import { Hero } from './components/Hero';
import { InquiryModal } from './components/InquiryModal';
import { Navbar } from './components/Navbar';
import { StorySection } from './components/StorySection';
import { TastingSection } from './components/TastingSection';
import { WINE_CATALOG, type WineBottle, type WineCategory } from './data/wines';

export const App: React.FC = () => {
  const [navTone, setNavTone] = useState<'light' | 'dark'>('light');
  const [scrolled, setScrolled] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<'Tutte' | WineCategory>('Tutte');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeWine, setActiveWine] = useState<WineBottle | null>(null);

  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryInitialMsg, setInquiryInitialMsg] = useState('');

  const darkZoneRef = useRef<HTMLDivElement>(null);

  const filteredWines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WINE_CATALOG.filter((wine) => {
      const matchesCat = selectedCategory === 'Tutte' || wine.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        wine.name.toLowerCase().includes(q) ||
        wine.producer.toLowerCase().includes(q) ||
        wine.appellation.toLowerCase().includes(q) ||
        wine.region.toLowerCase().includes(q) ||
        wine.grape.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    let rafId: number | null = null;

    const updateNav = () => {
      rafId = null;
      setScrolled(window.scrollY > 40);
      const darkThreshold =
        document.querySelector<HTMLElement>('[data-tone-threshold="dark"]') ??
        darkZoneRef.current;
      if (!darkThreshold) return;
      const rect = darkThreshold.getBoundingClientRect();
      setNavTone(rect.top <= 44 ? 'dark' : 'light');
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateNav);
    };

    updateNav();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleCycleWine = (direction: -1 | 1) => {
    if (!activeWine || filteredWines.length === 0) return;
    const currentIndex = filteredWines.findIndex((w) => w.id === activeWine.id);
    if (currentIndex === -1) {
      setActiveWine(filteredWines[0]);
      return;
    }
    const nextIndex = (currentIndex + direction + filteredWines.length) % filteredWines.length;
    setActiveWine(filteredWines[nextIndex]);
  };

  const openInquiryWithMessage = (msg: string) => {
    setActiveWine(null);
    setInquiryInitialMsg(msg);
    setInquiryOpen(true);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Salta al contenuto principale
      </a>

      <Navbar
        tone={navTone}
        scrolled={scrolled}
        onOpenInquiry={() => openInquiryWithMessage('')}
      />

      <main id="main-content">
        <Hero />
        <StorySection />
        <CatalogSection
          wines={filteredWines}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectWine={setActiveWine}
        />

        <div ref={darkZoneRef}>
          <TastingSection onRequestTasting={(summary) => openInquiryWithMessage(summary)} />
          <ContactSection onOpenInquiry={() => openInquiryWithMessage('')} />
        </div>
      </main>

      <BottleSheet
        wine={activeWine}
        onClose={() => setActiveWine(null)}
        onPrev={() => handleCycleWine(-1)}
        onNext={() => handleCycleWine(1)}
        onInquireWine={(wine) =>
          openInquiryWithMessage(
            `Vorrei sapere se è disponibile in enoteca: ${wine.name} (${wine.producer}, ${wine.vintage}).`
          )
        }
        hasMultiple={filteredWines.length > 1}
      />

      <InquiryModal
        open={inquiryOpen}
        initialMessage={inquiryInitialMsg}
        onClose={() => setInquiryOpen(false)}
      />
    </>
  );
};

export default App;
