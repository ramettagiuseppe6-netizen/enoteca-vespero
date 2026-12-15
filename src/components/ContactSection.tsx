import React from 'react';
import { ENOTECA_INFO } from '../data/enoteca';
import type { SiteTranslation } from '../data/translations';

interface ContactSectionProps {
  copy: SiteTranslation['contact'];
  navCopy: SiteTranslation['nav'];
  onOpenInquiry: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  copy,
  navCopy,
  onOpenInquiry,
}) => {
  return (
    <section id="contatti" className="closing" aria-labelledby="contact-heading">
      <div className="closing-grid">
        <div>
          <h2 id="contact-heading" className="display">
            {copy.headingLine1}
            <br />
            {copy.headingLine2}
          </h2>

          <a
            href={ENOTECA_INFO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="closing-address"
          >
            {ENOTECA_INFO.addressLine1}
          </a>
          <p className="closing-sub">{copy.addressSub}</p>

          <ul className="hours-list" aria-label={copy.hoursAria}>
            {copy.hours.map((row) => (
              <li key={row.days}>
                <span>{row.days}</span>
                <span className="num">{row.hours}</span>
              </li>
            ))}
          </ul>

          <div className="contact-actions">
            <a href={ENOTECA_INFO.phoneHref} className="btn btn-dark-ghost">
              {copy.callPrefix} {ENOTECA_INFO.phoneDisplay}
            </a>
            <a href={`mailto:${ENOTECA_INFO.email}`} className="btn btn-dark-ghost">
              {copy.emailBtn}
            </a>
            <button type="button" className="btn btn-wine" onClick={onOpenInquiry}>
              {copy.bookTableBtn}
            </button>
          </div>
        </div>

        <div className="streetview-card">
          <div className="streetview-head">
            <h3>{copy.streetViewTitle}</h3>
            <p>{copy.streetViewSub}</p>
          </div>

          <div className="streetview-frame-wrap">
            <iframe
              src={ENOTECA_INFO.streetViewEmbedUrl}
              title={copy.streetViewIframeTitle}
              width={600}
              height={450}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="streetview-frame"
            />
          </div>

          <a
            href={ENOTECA_INFO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="streetview-link"
          >
            {copy.streetViewOpenLink}
          </a>
        </div>
      </div>

      <footer className="site-footer">
        <span>{copy.demoNotice}</span>
        <nav className="footer-links" aria-label={copy.footerAria}>
          <a href="#storia">{navCopy.story}</a>
          <a href="#catalogo">{navCopy.catalog}</a>
          <a href="#degustazioni">{navCopy.tastings}</a>
          <a href="#annate">{navCopy.vintages}</a>
          <a href={ENOTECA_INFO.instagramUrl} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </nav>
      </footer>
    </section>
  );
};
