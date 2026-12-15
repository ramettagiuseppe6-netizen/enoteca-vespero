import React, { useEffect, useRef } from 'react';
import { ENOTECA_INFO } from '../data/enoteca';
import type { SiteTranslation } from '../data/translations';
import { CloseIcon } from './Icons';

interface ContactChoiceModalProps {
  open: boolean;
  copy: SiteTranslation['contactChoice'];
  onClose: () => void;
  onSelectWrite: () => void;
}

export const ContactChoiceModal: React.FC<ContactChoiceModalProps> = ({
  open,
  copy,
  onClose,
  onSelectWrite,
}) => {
  const callLinkRef = useRef<HTMLAnchorElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    callLinkRef.current?.focus({ preventScroll: true });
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

  return (
    <>
      <div className="scrim" onClick={onClose} aria-hidden="true" />
      <div
        className="modal-card modal-card-compact"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-choice-title"
      >
        <div className="modal-head">
          <h2 id="contact-choice-title">{copy.title}</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label={copy.closeAria}
          >
            <CloseIcon />
          </button>
        </div>

        <p className="choice-lead">{copy.lead}</p>

        <div className="choice-actions">
          <a
            ref={callLinkRef}
            href={ENOTECA_INFO.phoneHref}
            className="btn btn-wine btn-lg"
            onClick={onClose}
          >
            <span>{copy.callNow}</span>
            <span className="num">· {ENOTECA_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            className="btn btn-ink btn-lg"
            onClick={onSelectWrite}
          >
            {copy.writeUs}
          </button>
        </div>
      </div>
    </>
  );
};
