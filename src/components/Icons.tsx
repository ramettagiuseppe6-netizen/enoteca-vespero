import React from 'react';

export const WineGlassLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    width="20"
    height="24"
    viewBox="0 0 20 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M5 2.5H15L14.2 9.2C13.9 11.7 12.1 13.5 10 13.5C7.9 13.5 6.1 11.7 5.8 9.2L5 2.5Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M6.2 7.5C7.4 7.1 8.8 7.8 10 7.6C11.3 7.4 12.7 6.9 13.8 7.5L13.6 9.1C13.3 11.1 11.8 12.6 10 12.6C8.2 12.6 6.7 11.1 6.4 9.1L6.2 7.5Z"
      fill="#D98A3D"
    />
    <line x1="10" y1="13.5" x2="10" y2="21" stroke="currentColor" strokeWidth="1.4" />
    <line
      x1="6.5"
      y1="21.5"
      x2="13.5"
      y2="21.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

export const ChevronLeftIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path
      d="M11 4L6 9L11 14"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ChevronRightIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path
      d="M7 4L12 9L7 14"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CloseIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path
      d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const GlobeIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.3" />
    <ellipse cx="8" cy="8" rx="2.9" ry="6.2" stroke="currentColor" strokeWidth="1.2" />
    <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export const ChevronDownIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M3.5 5.5L7 9L10.5 5.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
