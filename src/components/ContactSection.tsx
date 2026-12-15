import React, { useState } from 'react';
import { ENOTECA_INFO, OPENING_HOURS } from '../data/enoteca';

interface ContactSectionProps {
  onOpenInquiry: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenInquiry }) => {
  const [bottleQuery, setBottleQuery] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [formState, setFormState] = useState<'idle' | 'loading' | 'done'>('idle');
  const [formError, setFormError] = useState<string | null>(null);

  const handleQuickCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bottleQuery.trim()) {
      setFormError('Indica il nome della bottiglia o del produttore che stai cercando.');
      return;
    }
    if (!contactEmail.trim() || !contactEmail.includes('@')) {
      setFormError('Inserisci un indirizzo email valido per la risposta.');
      return;
    }
    setFormError(null);
    setFormState('loading');
    window.setTimeout(() => {
      setFormState('done');
    }, 350);
  };

  const resetQuickForm = () => {
    setBottleQuery('');
    setContactEmail('');
    setFormState('idle');
    setFormError(null);
  };

  return (
    <section id="contatti" className="closing" aria-labelledby="contact-heading">
      <div className="closing-grid">
        <div>
          <h2 id="contact-heading" className="display">
            Passa in
            <br />
            enoteca
          </h2>

          <a
            href={ENOTECA_INFO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="closing-address"
          >
            {ENOTECA_INFO.addressLine1}
          </a>
          <p className="closing-sub">{ENOTECA_INFO.addressLine2}</p>

          <ul className="hours-list" aria-label="Orari di apertura">
            {OPENING_HOURS.map((row) => (
              <li key={row.days}>
                <span>{row.days}</span>
                <span className="num">{row.hours}</span>
              </li>
            ))}
          </ul>

          <div className="contact-actions">
            <a href={ENOTECA_INFO.phoneHref} className="btn btn-dark-ghost">
              Chiama {ENOTECA_INFO.phoneDisplay}
            </a>
            <a href={`mailto:${ENOTECA_INFO.email}`} className="btn btn-dark-ghost">
              Email
            </a>
            <button type="button" className="btn btn-wine" onClick={onOpenInquiry}>
              Prenota un tavolo
            </button>
          </div>
        </div>

        <div className="inquiry-card">
          <h3>Cerchi un’annata precisa?</h3>
          <p>
            La cantina custodisce bottiglie non esposte sul banco. Chiedi conferma della
            disponibilità prima di passare.
          </p>

          {formState === 'done' ? (
            <div className="form-success" role="status">
              <strong>Richiesta registrata (demo vetrina)</strong>
              <p style={{ margin: '8px 0 16px', fontSize: '15px', color: 'var(--soft-dark)' }}>
                Hai chiesto informazioni per “{bottleQuery.trim()}”. In produzione la risposta
                partirebbe verso {contactEmail.trim()}.
              </p>
              <button type="button" className="btn btn-dark-ghost" onClick={resetQuickForm}>
                Nuova richiesta
              </button>
            </div>
          ) : (
            <form onSubmit={handleQuickCheck} noValidate>
              {formError && (
                <p className="form-error" role="alert">
                  {formError}
                </p>
              )}

              <div className="field-group">
                <label htmlFor="quick-bottle">Vino o produttore</label>
                <input
                  id="quick-bottle"
                  type="text"
                  className="field-input"
                  placeholder="Es. Barolo 2018, Etna Bianco..."
                  value={bottleQuery}
                  onChange={(e) => setBottleQuery(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="quick-email">La tua email</label>
                <input
                  id="quick-email"
                  type="email"
                  className="field-input"
                  placeholder="nome@esempio.it"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn-wine btn-lg"
                disabled={formState === 'loading'}
              >
                {formState === 'loading' ? 'Verifica in corso...' : 'Chiedi disponibilità'}
              </button>
            </form>
          )}
        </div>
      </div>

      <footer className="site-footer">
        <span>{ENOTECA_INFO.demoNotice}</span>
        <nav className="footer-links" aria-label="Link di navigazione a piè di pagina">
          <a href="#storia">Storia</a>
          <a href="#catalogo">Catalogo</a>
          <a href="#degustazioni">Degustazioni</a>
          <a href={ENOTECA_INFO.instagramUrl} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </nav>
      </footer>
    </section>
  );
};
