import React from 'react';
import type { AppId } from '../types/os';

interface AppIconSvgProps {
  appId: AppId;
  className?: string;
}

/**
 * Custom procedural SVG icons for JM's Cozy Desktop OS apps.
 */
export const AppIconSvg: React.FC<AppIconSvgProps> = ({
  appId,
  className = 'h-10 w-10',
}) => {
  switch (appId) {
    case 'about':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect
            x="8"
            y="8"
            width="48"
            height="48"
            rx="14"
            fill="#ffe5cc"
            stroke="#593e2e"
            strokeWidth="3"
          />
          <circle
            cx="32"
            cy="25"
            r="9"
            fill="#e98451"
            stroke="#593e2e"
            strokeWidth="2.5"
          />
          <path
            d="M17 48c2-8 7.5-12 15-12s13 4 15 12"
            fill="#e98451"
            stroke="#593e2e"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="48" cy="16" r="5" fill="#ffd166" stroke="#593e2e" strokeWidth="2" />
        </svg>
      );

    case 'projects':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M8 18a6 6 0 0 1 6-6h13l5 6h18a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V18Z"
            fill="#ffd384"
            stroke="#593e2e"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect
            x="14"
            y="24"
            width="36"
            height="24"
            rx="4"
            fill="#fff8ec"
            stroke="#593e2e"
            strokeWidth="2.4"
          />
          <path
            d="M25 32l-5 4 5 4M39 32l5 4-5 4M34 30l-4 12"
            fill="none"
            stroke="#d96b38"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'tech-stack':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect
            x="8"
            y="8"
            width="48"
            height="48"
            rx="14"
            fill="#d9f0ea"
            stroke="#2f4d48"
            strokeWidth="3"
          />
          <rect
            x="16"
            y="16"
            width="14"
            height="14"
            rx="4"
            fill="#4ea898"
            stroke="#2f4d48"
            strokeWidth="2.4"
          />
          <rect
            x="34"
            y="16"
            width="14"
            height="14"
            rx="4"
            fill="#f4a261"
            stroke="#2f4d48"
            strokeWidth="2.4"
          />
          <rect
            x="16"
            y="34"
            width="14"
            height="14"
            rx="4"
            fill="#ffd166"
            stroke="#2f4d48"
            strokeWidth="2.4"
          />
          <rect
            x="34"
            y="34"
            width="14"
            height="14"
            rx="4"
            fill="#6c91c2"
            stroke="#2f4d48"
            strokeWidth="2.4"
          />
        </svg>
      );

    case 'experience':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect
            x="22"
            y="10"
            width="20"
            height="10"
            rx="4"
            fill="#e5c7a3"
            stroke="#593e2e"
            strokeWidth="2.8"
          />
          <rect
            x="8"
            y="18"
            width="48"
            height="36"
            rx="9"
            fill="#c68b59"
            stroke="#593e2e"
            strokeWidth="3"
          />
          <path
            d="M8 31h48"
            stroke="#593e2e"
            strokeWidth="2.6"
          />
          <rect
            x="27"
            y="27"
            width="10"
            height="8"
            rx="2.5"
            fill="#ffd166"
            stroke="#593e2e"
            strokeWidth="2.2"
          />
        </svg>
      );

    case 'contact':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect
            x="8"
            y="14"
            width="48"
            height="36"
            rx="9"
            fill="#fde8e1"
            stroke="#593e2e"
            strokeWidth="3"
          />
          <path
            d="M11 18l21 16 21-16"
            fill="none"
            stroke="#d96b38"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="48"
            cy="18"
            r="6"
            fill="#4ea898"
            stroke="#593e2e"
            strokeWidth="2.2"
          />
        </svg>
      );
  }
};
