import React from 'react';
import type { RepairIssueId } from '../utils/whatsapp';

export const BrandWordmark: React.FC<{ inverted?: boolean }> = ({ inverted = false }) => {
  const bg = inverted ? '#F6F7FA' : '#0B1424';
  const fg = inverted ? '#0B1424' : '#F6F7FA';
  const text = inverted ? '#F6F7FA' : '#0B1424';

  return (
    <span className="sr-wordmark">
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="sr-monogram-svg"
      >
        <rect width="64" height="64" rx="14" fill={bg} />
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="11.5"
          stroke="#C2CAD6"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          d="M26.5 22.5c-1.8-1.4-4.2-2.1-6.9-2.1-4.3 0-7.1 2.2-7.1 5.4 0 3.3 2.5 4.7 6.8 5.6l2.4.5c3.2.7 4.7 1.8 4.7 3.9 0 2.6-2.4 4.3-6.1 4.3-3.1 0-5.8-1.1-7.8-3.1l-2.3 2.9c2.4 2.4 5.9 3.7 10 3.7 6 0 10.1-3.1 10.1-7.9 0-4.1-2.7-6.3-7.6-7.3l-2.4-.5c-2.8-.6-4-1.5-4-3.1 0-1.7 1.6-2.8 4.1-2.8 2.1 0 4 .6 5.4 1.8l1.7-1.3zm8.2-1.8v22.6h3.9v-9.4h4.7l5.3 9.4h4.4l-5.8-10c2.9-.9 4.7-3.1 4.7-6.1 0-4-2.9-6.5-7.7-6.5h-9.5zm3.9 3.4h5.3c2.8 0 4.4 1.3 4.4 3.4 0 2.2-1.6 3.5-4.4 3.5h-5.3v-6.9z"
          fill={fg}
        />
        <circle cx="51" cy="14" r="3" fill="#214DCE" />
      </svg>
      <span className="sr-wordmark-text" style={{ color: text }}>
        SR MOBILES
      </span>
    </span>
  );
};

/**
 * WhatsApp icon — WhatsApp green (#25D366) is reserved strictly for this icon.
 */
export const WhatsAppIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="wa-icon"
  >
    <circle cx="12" cy="12" r="11" fill="#25D366" />
    <path
      d="M17.1 14.3c-.28-.14-1.65-.81-1.9-.9-.25-.1-.44-.14-.62.14-.19.28-.72.9-.88 1.08-.16.19-.32.21-.6.07-.28-.14-1.17-.43-2.23-1.38-.82-.73-1.38-1.64-1.54-1.92-.16-.28-.02-.43.12-.57.12-.12.28-.32.42-.48.14-.16.19-.28.28-.46.09-.19.05-.35-.02-.49-.07-.14-.62-1.5-.85-2.05-.22-.53-.45-.46-.62-.47h-.53c-.19 0-.49.07-.74.35-.25.28-.97.95-.97 2.31 0 1.36.99 2.68 1.13 2.86.14.19 1.95 2.98 4.72 4.18.66.28 1.17.45 1.57.58.66.21 1.26.18 1.74.11.53-.08 1.65-.67 1.88-1.32.23-.65.23-1.21.16-1.32-.07-.12-.25-.19-.53-.33Z"
      fill="#FFFFFF"
    />
  </svg>
);

/**
 * Understated brushed-metal clock-tower arc inspired by Darsi's Clock Tower Center.
 * Includes 12 fine hour marks in the hero variant and a quiet partial arc in the location variant.
 */
export const ClockTowerArc: React.FC<{ variant: 'hero' | 'location' }> = ({ variant }) => {
  if (variant === 'location') {
    const ticks = [0, 1, 2, 3, 4];
    const cx = 140;
    const cy = 140;
    const r = 112;
    return (
      <svg
        className="clock-arc clock-arc--location"
        viewBox="0 0 280 140"
        width="280"
        height="140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="loc-arc-metal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C2CAD6" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#8E9BAE" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#C2CAD6" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path
          d="M 28 140 A 112 112 0 0 1 252 140"
          stroke="url(#loc-arc-metal)"
          strokeWidth="1.5"
        />
        <path
          d="M 42 140 A 98 98 0 0 1 238 140"
          stroke="#C2CAD6"
          strokeOpacity="0.28"
          strokeWidth="0.9"
        />
        {ticks.map((idx) => {
          const deg = -150 + idx * 30;
          const rad = (deg * Math.PI) / 180;
          const x1 = cx + Math.cos(rad) * (r - 10);
          const y1 = cy + Math.sin(rad) * (r - 10);
          const x2 = cx + Math.cos(rad) * (r - 1);
          const y2 = cy + Math.sin(rad) * (r - 1);
          return (
            <line
              key={idx}
              x1={x1.toFixed(2)}
              y1={y1.toFixed(2)}
              x2={x2.toFixed(2)}
              y2={y2.toFixed(2)}
              stroke="#7A889C"
              strokeOpacity="0.7"
              strokeWidth={idx === 2 ? '1.8' : '1.1'}
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    );
  }

  // Hero: full dial ring with 12 fine hour marks behind the 3D phone
  const cx = 230;
  const cy = 230;
  const outerR = 196;
  const hours = Array.from({ length: 12 }, (_, i) => i);

  return (
    <svg
      className="clock-arc clock-arc--hero"
      viewBox="0 0 460 460"
      width="460"
      height="460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-arc-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D3DAE4" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#94A1B3" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#C2CAD6" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      {/* Thin brushed-metal outer & inner bezel arcs */}
      <circle
        cx={cx}
        cy={cy}
        r={outerR}
        stroke="url(#hero-arc-metal)"
        strokeWidth="1.6"
      />
      <circle
        cx={cx}
        cy={cy}
        r={outerR - 14}
        stroke="#C2CAD6"
        strokeOpacity="0.35"
        strokeWidth="0.9"
      />
      {/* Twelve fine hour marks */}
      {hours.map((h) => {
        const angle = ((h * 30 - 90) * Math.PI) / 180;
        const isCardinal = h % 3 === 0;
        const inner = outerR - (isCardinal ? 16 : 10);
        const outer = outerR - 2;
        const x1 = cx + Math.cos(angle) * inner;
        const y1 = cy + Math.sin(angle) * inner;
        const x2 = cx + Math.cos(angle) * outer;
        const y2 = cy + Math.sin(angle) * outer;
        return (
          <line
            key={h}
            x1={x1.toFixed(2)}
            y1={y1.toFixed(2)}
            x2={x2.toFixed(2)}
            y2={y2.toFixed(2)}
            stroke={isCardinal ? '#5F6F85' : '#8A97AA'}
            strokeOpacity={isCardinal ? '0.85' : '0.62'}
            strokeWidth={isCardinal ? '2' : '1.2'}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
};

export const RepairIssueIcon: React.FC<{ issue: RepairIssueId }> = ({ issue }) => {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (issue) {
    case 'display':
      return (
        <svg {...common}>
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <path d="M10 18.5h4" />
          <path d="M9 8.5l6 6M15 8.5l-2.5 2.5" />
        </svg>
      );
    case 'battery':
      return (
        <svg {...common}>
          <rect x="3" y="7" width="16" height="10" rx="2" />
          <path d="M21 10v4" />
          <path d="M11.5 9.5L9.5 12h3l-2 2.5" />
        </svg>
      );
    case 'charging':
      return (
        <svg {...common}>
          <path d="M12 2v5" />
          <path d="M8 7h8v3.5a4 4 0 0 1-8 0V7Z" />
          <path d="M12 14.5V22" />
          <path d="M10 4.5h4" />
        </svg>
      );
    case 'audio':
      return (
        <svg {...common}>
          <path d="M4 9.5v5h4l5 4V5.5l-5 4H4Z" />
          <path d="M16.5 8.5a5 5 0 0 1 0 7" />
          <path d="M19.2 6a8.5 8.5 0 0 1 0 12" />
        </svg>
      );
    case 'camera':
      return (
        <svg {...common}>
          <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h2l1.2-1.8h4.6L15.5 5h2A2.5 2.5 0 0 1 20 7.5v10a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-10Z" />
          <circle cx="12" cy="12.5" r="3.5" />
        </svg>
      );
    case 'software':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M9.5 9.5L7 12l2.5 2.5" />
          <path d="M14.5 9.5L17 12l-2.5 2.5" />
          <path d="M13 8.5l-2 7" />
        </svg>
      );
    case 'other':
    default:
      return (
        <svg {...common}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.7-3.7a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.7 3.7Z" />
        </svg>
      );
  }
};

export const SearchIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export const MenuIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const MapPinIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s-6.5-5.7-6.5-11.2a6.5 6.5 0 1 1 13 0C18.5 15.3 12 21 12 21Z" />
    <circle cx="12" cy="9.8" r="2.3" />
  </svg>
);

export const CopyIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

export const CheckIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);
