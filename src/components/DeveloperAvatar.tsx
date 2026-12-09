import React from 'react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';

interface DeveloperAvatarProps {
  className?: string;
}

/**
 * Self-contained illustrated developer avatar for JM.
 * To swap in a real photo later, import your image and assign it to
 * `PORTFOLIO_OWNER.customAvatarUrl` in `src/data/portfolioData.ts`.
 */
export const DeveloperAvatar: React.FC<DeveloperAvatarProps> = ({
  className = 'h-20 w-20',
}) => {
  if (PORTFOLIO_OWNER.customAvatarUrl) {
    return (
      <img
        src={PORTFOLIO_OWNER.customAvatarUrl}
        alt={`${PORTFOLIO_OWNER.fullName} avatar`}
        className={`${className} rounded-2xl object-cover`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label="Illustrated developer avatar of JM"
      className={className}
    >
      <defs>
        <linearGradient id="devAvatarBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde6c4" />
          <stop offset="100%" stopColor="#f5c095" />
        </linearGradient>
        <linearGradient id="devHoodie" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e77d48" />
          <stop offset="100%" stopColor="#c55a2b" />
        </linearGradient>
      </defs>

      <rect
        x="4"
        y="4"
        width="112"
        height="112"
        rx="26"
        fill="url(#devAvatarBg)"
        stroke="#5c4130"
        strokeWidth="3"
      />
      {/* Subtle desk laptop corner */}
      <path
        d="M28 106c4-20 16-30 32-30s28 10 32 30H28Z"
        fill="url(#devHoodie)"
        stroke="#412b1e"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Neck & Head */}
      <rect x="53" y="64" width="14" height="14" rx="6" fill="#f9d2b4" />
      <circle
        cx="60"
        cy="49"
        r="24"
        fill="#ffe0c4"
        stroke="#412b1e"
        strokeWidth="3"
      />
      {/* Cozy hair */}
      <path
        d="M35 46c2-16 14-24 26-24 13 0 23 9 23 23-5-6-11-8-17-5-6 3-11 2-15-2-6 4-11 6-17 8Z"
        fill="#33231a"
      />
      {/* Glasses */}
      <circle
        cx="50"
        cy="51"
        r="7.5"
        fill="#ffffff"
        fillOpacity="0.32"
        stroke="#33231a"
        strokeWidth="2.6"
      />
      <circle
        cx="70"
        cy="51"
        r="7.5"
        fill="#ffffff"
        fillOpacity="0.32"
        stroke="#33231a"
        strokeWidth="2.6"
      />
      <path d="M57.5 51h5" stroke="#33231a" strokeWidth="2.6" />
      {/* Eyes */}
      <circle cx="50" cy="51" r="2.3" fill="#2b1c14" />
      <circle cx="70" cy="51" r="2.3" fill="#2b1c14" />
      <circle cx="51" cy="50" r="0.9" fill="#ffffff" />
      <circle cx="71" cy="50" r="0.9" fill="#ffffff" />
      {/* Cheeks & smile */}
      <ellipse cx="42" cy="57" rx="3.4" ry="2" fill="#f3987d" fillOpacity="0.7" />
      <ellipse cx="78" cy="57" rx="3.4" ry="2" fill="#f3987d" fillOpacity="0.7" />
      <path
        d="M55 60c2.6 2.5 7.4 2.5 10 0"
        fill="none"
        stroke="#33231a"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Mini coffee mug */}
      <rect
        x="82"
        y="84"
        width="16"
        height="16"
        rx="4"
        fill="#fffaf2"
        stroke="#412b1e"
        strokeWidth="2.4"
      />
      <path
        d="M98 88h3a3 3 0 0 1 0 6h-3"
        fill="none"
        stroke="#412b1e"
        strokeWidth="2.4"
      />
    </svg>
  );
};
