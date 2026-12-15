import React, { useState } from 'react';
import type { SiteTranslation } from '../data/translations';

interface VintageSectionProps {
  copy: SiteTranslation['vintages'];
}

export const VintageSection: React.FC<VintageSectionProps> = ({ copy }) => {
  const [bottleQuery, setBottleQuery] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [formState, setFormState] = useState<'idle' | 'loading' | 'done'>('idle');
  const [formError, setFormError] = useState<string | null>(null);

  const handleQuickCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bottleQuery.trim()) {
      setFormError(copy.errBottle);
      return;
    }
    if (!contactEmail.trim() || !contactEmail.includes('@')) {
      setFormError(copy.errEmail);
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
    <section id="annate" className="vintage-sec" aria-labelledby="vintage-heading">
      <div className="vintage-grid">
        <div className="vintage-copy">
          <p className="vintage-kicker">{copy.kicker}</p>
          <h2 id="vintage-heading" className="display vintage-heading">
            {copy.heading}
          </h2>
          <p className="vintage-lead">{copy.lead}</p>
        </div>

        <div className="inquiry-card">
          <h3>{copy.cardTitle}</h3>
          <p>{copy.cardLead}</p>

          {formState === 'done' ? (
            <div className="form-success" role="status">
              <strong>{copy.doneTitle}</strong>
              <p style={{ margin: '8px 0 16px', fontSize: '15px', color: 'var(--soft-dark)' }}>
                {copy.doneBody(bottleQuery.trim(), contactEmail.trim())}
              </p>
              <button type="button" className="btn btn-dark-ghost" onClick={resetQuickForm}>
                {copy.resetBtn}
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
                <label htmlFor="quick-bottle">{copy.labelBottle}</label>
                <input
                  id="quick-bottle"
                  type="text"
                  className="field-input"
                  placeholder={copy.placeholderBottle}
                  value={bottleQuery}
                  onChange={(e) => setBottleQuery(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="quick-email">{copy.labelEmail}</label>
                <input
                  id="quick-email"
                  type="email"
                  className="field-input"
                  placeholder={copy.placeholderEmail}
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn-wine btn-lg"
                disabled={formState === 'loading'}
              >
                {formState === 'loading' ? copy.submitLoading : copy.submitIdle}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
