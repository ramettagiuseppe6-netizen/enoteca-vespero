import React, { useEffect, useState } from 'react';
import { CloseIcon, WineGlassLogo } from './Icons';

interface NavbarProps {
  tone: 'light' | 'dark';
  scrolled: boolean;
  onOpenInquiry: () => void;
}

const NAV_ITEMS = [
  { href: '#storia', label: 'Storia' },
  { href: '#catalogo', label: 'Catalogo' },
  { href: '#degustazioni', label: 'Degustazioni' },
  { href: '#contatti', label: 'Contatti' },
];

export const Navbar: React.FC<NavbarProps> = ({ tone, scrolled, onOpenInquiry }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-nav" data-tone={tone} data-scrolled={scrolled ? 'true' : 'false'}>
      <a href="#top" className="brand-link" aria-label="Enoteca Vespero, torna all'inizio">
        <WineGlassLogo />
        <span>Vespero</span>
      </a>

      <nav className="nav-pill" aria-label="Navigazione principale">
        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="nav-link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <button type="button" className="nav-cta-pill" onClick={onOpenInquiry}>
          Chiedi in cantina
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
            <span>Chiudi</span>
          </>
        ) : (
          <span>Menu</span>
        )}
      </button>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="mobile-drawer" aria-label="Menu mobile">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              <span>{item.label}</span>
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenInquiry();
            }}
          >
            <span>Chiedi in cantina</span>
          </button>
        </nav>
      )}
    </header>
  );
};
