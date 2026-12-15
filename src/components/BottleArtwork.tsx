import React, { useId } from 'react';
import type { WineBottle } from '../data/wines';

interface BottleArtworkProps {
  wine: WineBottle;
}

const SILHOUETTE_PATHS: Record<WineBottle['shape'], { glass: string; liquid: string; labelY: number; labelH: number }> = {
  burgundy: {
    glass:
      'M48 16 C48 13, 62 13, 62 16 L63 72 C64 98, 92 118, 92 156 L92 316 C92 325, 86 330, 55 330 C24 330, 18 325, 18 316 L18 156 C18 118, 46 98, 47 72 Z',
    liquid:
      'M20 156 C20 128, 38 112, 55 112 C72 112, 90 128, 90 156 L90 314 C90 321, 84 326, 55 326 C26 326, 20 321, 20 314 Z',
    labelY: 186,
    labelH: 88,
  },
  bordeaux: {
    glass:
      'M48 16 C48 13, 62 13, 62 16 L62 76 C63 94, 88 98, 88 122 L88 316 C88 325, 82 330, 55 330 C28 330, 22 325, 22 316 L22 122 C22 98, 47 94, 48 76 Z',
    liquid:
      'M24 126 C24 108, 40 103, 55 103 C70 103, 86 108, 86 126 L86 314 C86 321, 80 326, 55 326 C30 326, 24 321, 24 314 Z',
    labelY: 168,
    labelH: 96,
  },
  alsace: {
    glass:
      'M49 14 C49 11, 61 11, 61 14 L63 82 C66 112, 82 146, 82 184 L82 318 C82 326, 76 330, 55 330 C34 330, 28 326, 28 318 L28 184 C28 146, 44 112, 47 82 Z',
    liquid:
      'M30 184 C30 150, 43 122, 55 122 C67 122, 80 150, 80 184 L80 316 C80 322, 74 326, 55 326 C36 326, 30 322, 30 316 Z',
    labelY: 198,
    labelH: 84,
  },
  sparkling: {
    glass:
      'M47 18 C47 14, 63 14, 63 18 L64 78 C66 104, 94 126, 94 166 L94 315 C94 325, 87 330, 55 330 C23 330, 16 325, 16 315 L16 166 C16 126, 44 104, 46 78 Z',
    liquid:
      'M18 166 C18 134, 38 116, 55 116 C72 116, 92 134, 92 166 L92 313 C92 321, 85 326, 55 326 C25 326, 18 321, 18 313 Z',
    labelY: 192,
    labelH: 82,
  },
};

const LabelMotif: React.FC<{ motif: WineBottle['motif']; stroke: string }> = ({ motif, stroke }) => {
  switch (motif) {
    case 'sun':
      return (
        <g stroke={stroke} strokeWidth="1" fill="none">
          <circle cx="55" cy="212" r="8" />
          <path d="M55 198v4M55 222v4M41 212h4M65 212h4M45 202l3 3M62 219l3 3M65 202l-3 3M48 219l-3 3" />
        </g>
      );
    case 'wave':
      return (
        <path
          d="M39 214 Q45 208, 51 214 T63 214 T71 214"
          stroke={stroke}
          strokeWidth="1.2"
          fill="none"
        />
      );
    case 'stone':
      return (
        <path
          d="M44 220 L49 205 L57 203 L66 212 L62 222 Z"
          stroke={stroke}
          strokeWidth="1.1"
          fill="none"
        />
      );
    case 'arch':
      return (
        <path
          d="M46 222 V211 A9 9 0 0 1 64 211 V222"
          stroke={stroke}
          strokeWidth="1.1"
          fill="none"
        />
      );
    case 'leaf':
      return (
        <g stroke={stroke} strokeWidth="1.1" fill="none">
          <path d="M55 223 C45 218, 45 205, 55 200 C65 205, 65 218, 55 223 Z" />
          <path d="M55 202 V223" />
        </g>
      );
    case 'moon':
      return (
        <path
          d="M59 203 A9 9 0 1 0 59 221 A7 7 0 1 1 59 203 Z"
          stroke={stroke}
          strokeWidth="1.1"
          fill="none"
        />
      );
    case 'vine':
      return (
        <path
          d="M45 220 C51 216, 51 206, 57 204 C62 202, 63 209, 59 212"
          stroke={stroke}
          strokeWidth="1.1"
          fill="none"
        />
      );
    case 'oak':
      return (
        <g stroke={stroke} strokeWidth="1" fill="none">
          <circle cx="55" cy="212" r="9" />
          <circle cx="55" cy="212" r="4" />
        </g>
      );
  }
};

export const BottleArtwork: React.FC<BottleArtworkProps> = ({ wine }) => {
  const uid = useId().replace(/:/g, '');
  const shape = SILHOUETTE_PATHS[wine.shape];
  const labelW = wine.shape === 'alsace' ? 48 : 60;
  const labelX = (110 - labelW) / 2;

  return (
    <svg
      viewBox="0 0 110 340"
      fill="none"
      role="img"
      aria-label={`${wine.name}, ${wine.appellation}`}
    >
      <defs>
        <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={wine.glassTint} stopOpacity="0.95" />
          <stop offset="28%" stopColor={wine.glassTint} stopOpacity="0.72" />
          <stop offset="72%" stopColor={wine.glassTint} stopOpacity="0.88" />
          <stop offset="100%" stopColor="#140A10" stopOpacity="0.75" />
        </linearGradient>

        <linearGradient id={`liquid-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={wine.liquidColor} stopOpacity="0.88" />
          <stop offset="45%" stopColor={wine.liquidColor} stopOpacity="0.76" />
          <stop offset="100%" stopColor="#1B0A0F" stopOpacity="0.55" />
        </linearGradient>

        <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <radialGradient id={`glow-${uid}`} cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#FFF7E6" stopOpacity="0.9" />
          <stop offset="45%" stopColor={wine.glowColor} stopOpacity="0.72" />
          <stop offset="100%" stopColor={wine.glowColor} stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`cyl-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <clipPath id={`clip-${uid}`}>
          <path d={shape.glass} />
        </clipPath>
      </defs>

      <g clipPath={`url(#clip-${uid})`}>
        {/* Base glass silhouette */}
        <path d={shape.glass} fill={`url(#glass-${uid})`} />

        {/* Wine liquid inside */}
        <path d={shape.liquid} fill={`url(#liquid-${uid})`} />

        {/* Dynamic internal refraction glow driven by pointer proximity (--lit, --lx, --ly, --hx) */}
        <g className="bottle-glow-layer">
          <ellipse
            cx="55"
            cy="210"
            rx="46"
            ry="118"
            fill={`url(#glow-${uid})`}
          />
          <rect
            className="bottle-cyl-sheen"
            x="45"
            y="36"
            width="20"
            height="292"
            fill={`url(#cyl-${uid})`}
          />
          <path
            d={shape.glass}
            stroke={wine.glowColor}
            strokeWidth="2.4"
            strokeOpacity="0.65"
            fill="none"
          />
        </g>

        {/* Subtle punt / glass base thickness */}
        <path
          d="M22 322 Q55 304 88 322 L88 334 L22 334 Z"
          fill="#140A10"
          fillOpacity="0.32"
        />

        {/* Vertical specular highlight along left shoulder and body */}
        <path
          d="M32 108 L40 108 L36 318 L28 318 Z"
          fill={`url(#sheen-${uid})`}
        />
        <rect x="49" y="20" width="3" height="62" fill="#FFFFFF" fillOpacity="0.24" />
      </g>

      {/* Outer crisp rim */}
      <path d={shape.glass} stroke="#1B1A1C" strokeOpacity="0.22" strokeWidth="1" />

      {/* Capsule / Closure */}
      {wine.capType === 'crown' ? (
        <g>
          <rect x="45.5" y="11" width="19" height="7" rx="2" fill={wine.capsuleColor} />
          <line x1="47" y1="15" x2="63" y2="15" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
        </g>
      ) : (
        <g>
          <path
            d="M46 14 C46 11, 64 11, 64 14 L64.5 52 C61 55, 58 50, 55 54 C52 57, 49 51, 45.5 53 Z"
            fill={wine.capsuleColor}
          />
          {wine.capType === 'wax' && (
            <path
              d="M59 50 L59 60 C59 62, 62 62, 62 59 L62 49 Z"
              fill={wine.capsuleColor}
            />
          )}
          <rect x="46" y="15" width="18" height="3" fill="#FFFFFF" fillOpacity="0.16" />
        </g>
      )}

      {/* Cotton / Kraft Paper Label */}
      <g>
        <rect
          x={labelX}
          y={shape.labelY}
          width={labelW}
          height={shape.labelH}
          rx="1.5"
          fill={wine.labelTone}
          stroke="#1B1A1C"
          strokeOpacity="0.14"
          strokeWidth="0.7"
        />
        <LabelMotif motif={wine.motif} stroke="#3D3632" />
        <text
          x="55"
          y={shape.labelY + 52}
          textAnchor="middle"
          fill="#1B1A1C"
          fontFamily="Fraunces, Georgia, serif"
          fontSize="7.4"
          fontWeight="400"
        >
          {wine.name.length > 13 ? wine.name.slice(0, 12) + '.' : wine.name}
        </text>
        <text
          x="55"
          y={shape.labelY + 64}
          textAnchor="middle"
          fill="#625B56"
          fontFamily="Inter, sans-serif"
          fontSize="4.7"
          letterSpacing="0.5"
        >
          {wine.vintage} · {wine.region.split(',')[0].slice(0, 12).toUpperCase()}
        </text>
      </g>
    </svg>
  );
};
