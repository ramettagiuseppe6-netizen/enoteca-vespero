import React, { useEffect, useRef, useState } from 'react';
import { ENOTECA_INFO } from '../data/enoteca';
import type { SiteTranslation } from '../data/translations';
import { CloseIcon } from './Icons';

interface InquiryModalProps {
  open: boolean;
  initialMessage: string;
  copy: SiteTranslation['modal'];
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  open,
  initialMessage,
  copy,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(initialMessage);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [error, setError] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMessage(initialMessage);
    setStatus('idle');
    setError(null);
  }, [initialMessage, open]);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    nameInputRef.current?.focus({ preventScroll: true });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = prevOverflow;
      previousFocusRef.current?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(copy.errName);
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError(copy.errEmail);
      return;
    }
    if (!message.trim()) {
      setError(copy.errMsg);
      return;
    }

    setError(null);
    setStatus('submitting');
    window.setTimeout(() => {
      setStatus('sent');
    }, 350);
  };

  return (
    <>
      <div className="scrim" onClick={onClose} aria-hidden="true" />
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-modal-title"
      >
        <div className="modal-head">
          <h2 id="inquiry-modal-title">{copy.title}</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label={copy.closeAria}
          >
            <CloseIcon />
          </button>
        </div>

        {status === 'sent' ? (
          <div className="form-success form-success-light" role="status">
            <strong>{copy.sentTitle}</strong>
            <p style={{ margin: '8px 0 16px' }}>
              {copy.sentBody(name.trim(), ENOTECA_INFO.email)}
            </p>
            <button type="button" className="btn btn-ink" onClick={onClose}>
              {copy.backBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <p style={{ margin: '0 0 18px', color: 'var(--soft)', fontSize: '15.5px' }}>
              {copy.lead}
            </p>

            {error && (
              <p className="form-error form-error-light" role="alert">
                {error}
              </p>
            )}

            <div className="field-group">
              <label htmlFor="modal-name" style={{ color: 'var(--ink)' }}>
                {copy.labelName}
              </label>
              <input
                ref={nameInputRef}
                id="modal-name"
                type="text"
                className="field-input field-input-light"
                placeholder={copy.placeholderName}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="modal-email" style={{ color: 'var(--ink)' }}>
                {copy.labelEmail}
              </label>
              <input
                id="modal-email"
                type="email"
                className="field-input field-input-light"
                placeholder={copy.placeholderEmail}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="modal-msg" style={{ color: 'var(--ink)' }}>
                {copy.labelMsg}
              </label>
              <textarea
                id="modal-msg"
                rows={4}
                className="field-input field-input-light"
                placeholder={copy.placeholderMsg}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn btn-ink btn-lg"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? copy.submitLoading : copy.submitIdle}
            </button>
          </form>
        )}
      </div>
    </>
  );
};
