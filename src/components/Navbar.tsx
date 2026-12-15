import React, { useEffect, useRef, useState } from 'react';
import { LANGUAGE_OPTIONS, type Language, type SiteTranslation } from '../data/translations';
import { ChevronDownIcon, CloseIcon, GlobeIcon, WineGlassLogo } from './Icons';

interface NavbarProps {
  tone: 'light' | 'dark';
  scrolled: boolean;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  copy: SiteTranslation['nav'];
  onOpenInquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  tone,
  scrolled,
  lang,
  onChangeLang,
  copy,
  onOpenInquiry,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langWrapRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { href: '#storia', label: copy.story },
    { href: '#catalogo', label: copy.catalog },
    { href: '#degustazioni', label: copy.tastings },
    { href: '#annate', label: copy.vintages },
    { href: '#contatti', label: copy.visit },
  ];

  const activeLang = LANGUAGE_OPTIONS.find((opt) => opt.code === lang) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!menuOpen && !langOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setLangOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (langWrapRef.current && !langWrapRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, [menuOpen, langOpen]);

  return (
    <header className="site-nav" data-tone={tone} data-scrolled={scrolled ? 'true' : 'false'}>
      <a href="#top" className="brand-link" aria-label={copy.brandAria}>
        <WineGlassLogo />
        <span>Vespero</span>
      </a>

      <nav className="nav-pill" aria-label={copy.mainAria}>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="nav-link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div ref={langWrapRef} className="lang-switcher">
          <button
            type="button"
            className="lang-trigger"
            aria-haspopup="listbox"
            aria-expanded={langOpen}
            aria-label={`${copy.langLabel}: ${activeLang.label}`}
            onClick={() => setLangOpen((prev) => !prev)}
          >
            <GlobeIcon />
            <span>{activeLang.short}</span>
            <ChevronDownIcon />
          </button>

          {langOpen && (
            <ul className="lang-menu" role="listbox" aria-label={copy.langLabel}>
              {LANGUAGE_OPTIONS.map((opt) => (
                <li key={opt.code} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={opt.code === lang}
                    className="lang-option"
                    onClick={() => {
                      onChangeLang(opt.code);
                      setLangOpen(false);
                    }}
                  >
                    <span className="lang-option-code">{opt.short}</span>
                    <span>{opt.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button type="button" className="nav-cta-pill" onClick={onOpenInquiry}>
          {copy.inquireCta}
        </button>
      </nav>

      <button
        type="button"
        className="mobile-menu-btn"
        aria-expanded={menuOpen}
        aria-controls="mobile-nav-drawer"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? (
          <>
            <CloseIcon />
            <span>{copy.close}</span>
          </>
        ) : (
          <span>{copy.menu}</span>
        )}
      </button>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="mobile-drawer" aria-label={copy.mobileAria}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              <span>{item.label}</span>
            </a>
          ))}

          <div className="mobile-lang-row" role="group" aria-label={copy.langLabel}>
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                className="mobile-lang-pill"
                aria-pressed={opt.code === lang}
                onClick={() => {
                  onChangeLang(opt.code);
                }}
              >
                {opt.short}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="mobile-drawer-cta"
            onClick={() => {
              setMenuOpen(false);
              onOpenInquiry();
            }}
          >
            <span>{copy.inquireCta}</span>
          </button>
        </nav>
      )}
    </header>
  );
};
