import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BottleSheet } from './components/BottleSheet';
import { CatalogSection } from './components/CatalogSection';
import { ContactChoiceModal } from './components/ContactChoiceModal';
import { ContactSection } from './components/ContactSection';
import { Hero } from './components/Hero';
import { InquiryModal } from './components/InquiryModal';
import { Navbar } from './components/Navbar';
import { StorySection } from './components/StorySection';
import { TastingSection } from './components/TastingSection';
import { VintageSection } from './components/VintageSection';
import { TRANSLATIONS, type Language } from './data/translations';
import { WINE_CATALOG, type WineBottle, type WineCategory } from './data/wines';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('it');
  const [navTone, setNavTone] = useState<'light' | 'dark'>('light');
  const [scrolled, setScrolled] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<'Tutte' | WineCategory>('Tutte');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeWine, setActiveWine] = useState<WineBottle | null>(null);

  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryInitialMsg, setInquiryInitialMsg] = useState('');
  const [choiceOpen, setChoiceOpen] = useState(false);

  const darkZoneRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
  }, [lang, t.metaTitle]);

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
    setChoiceOpen(false);
    setInquiryInitialMsg(msg);
    setInquiryOpen(true);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skipLink}
      </a>

      <Navbar
        tone={navTone}
        scrolled={scrolled}
        lang={lang}
        onChangeLang={setLang}
        copy={t.nav}
        onOpenInquiry={() => setChoiceOpen(true)}
      />

      <main id="main-content">
        <Hero copy={t.hero} />
        <StorySection copy={t.story} />
        <CatalogSection
          wines={filteredWines}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectWine={setActiveWine}
          copy={t.catalog}
        />

        <div ref={darkZoneRef}>
          <TastingSection
            copy={t.tasting}
            onRequestTasting={(summary) => openInquiryWithMessage(summary)}
          />
          <VintageSection copy={t.vintages} />
          <ContactSection
            copy={t.contact}
            navCopy={t.nav}
            onOpenInquiry={() => openInquiryWithMessage('')}
          />
        </div>
      </main>

      <BottleSheet
        wine={activeWine}
        lang={lang}
        copy={t.sheet}
        categoryLabel={activeWine ? t.catalog.categories[activeWine.category] : ''}
        onClose={() => setActiveWine(null)}
        onPrev={() => handleCycleWine(-1)}
        onNext={() => handleCycleWine(1)}
        onInquireWine={(wine) =>
          openInquiryWithMessage(t.sheet.inquirePrefix(wine.name, wine.producer, wine.vintage))
        }
        hasMultiple={filteredWines.length > 1}
      />

      <ContactChoiceModal
        open={choiceOpen}
        copy={t.contactChoice}
        onClose={() => setChoiceOpen(false)}
        onSelectWrite={() => openInquiryWithMessage('')}
      />

      <InquiryModal
        open={inquiryOpen}
        initialMessage={inquiryInitialMsg}
        copy={t.modal}
        onClose={() => setInquiryOpen(false)}
      />
    </>
  );
};

export default App;
