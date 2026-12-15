/**
 * Self-contained cute cartoonish SVG mascot used by @tsparticles/react as a floating
 * desktop particle AND easily swappable in one place!
 *
 * HOW TO REPLACE WITH YOUR OWN IMAGE:
 * 1. Drop your PNG/SVG/WebP into `src/assets/` (e.g., `import myAvatar from './my-avatar.png'`)
 * 2. Export `FLOATING_MASCOT_SRC = myAvatar` below (or paste a local data URI).
 */
/*
const MASCOT_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <defs>
    <linearGradient id="hoodie" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f59e6c" />
      <stop offset="100%" stop-color="#d96b38" />
    </linearGradient>
    <linearGradient id="screenGlow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff4d6" />
      <stop offset="100%" stop-color="#ffd28e" />
    </linearGradient>
  </defs>
  <!-- Soft outer aura -->
  <circle cx="48" cy="48" r="42" fill="#fff7ec" fill-opacity="0.22" />
  <!-- Hoodie body -->
  <path d="M24 79c2-15 11-23 24-23s22 8 24 23H24z" fill="url(#hoodie)" stroke="#3a281d" stroke-width="3" stroke-linejoin="round" />
  <!-- Cat-ear beanie / headphones -->
  <path d="M26 35l-4-13 13 6" fill="#5e4b40" stroke="#3a281d" stroke-width="3" stroke-linejoin="round" />
  <path d="M70 35l4-13-13 6" fill="#5e4b40" stroke="#3a281d" stroke-width="3" stroke-linejoin="round" />
  <!-- Head -->
  <circle cx="48" cy="41" r="21" fill="#ffe1c6" stroke="#3a281d" stroke-width="3" />
  <!-- Cozy dark hair bangs -->
  <path d="M27 38c2-13 12-19 22-19 11 0 20 7 20 19-4-5-9-7-14-5-5 2-9 1-13-2-5 3-10 5-15 7z" fill="#3a281d" />
  <!-- Round glasses -->
  <circle cx="40" cy="43" r="6.5" fill="url(#screenGlow)" fill-opacity="0.35" stroke="#3a281d" stroke-width="2.5" />
  <circle cx="56" cy="43" r="6.5" fill="url(#screenGlow)" fill-opacity="0.35" stroke="#3a281d" stroke-width="2.5" />
  <path d="M46.5 43h3" stroke="#3a281d" stroke-width="2.5" stroke-linecap="round" />
  <!-- Eyes -->
  <circle cx="40" cy="43" r="2.2" fill="#2c1d14" />
  <circle cx="56" cy="43" r="2.2" fill="#2c1d14" />
  <circle cx="40.8" cy="42.1" r="0.8" fill="#ffffff" />
  <circle cx="56.8" cy="42.1" r="0.8" fill="#ffffff" />
  <!-- Rosy cheeks & happy smile -->
  <ellipse cx="33" cy="49" rx="3.2" ry="1.8" fill="#f79d84" fill-opacity="0.7" />
  <ellipse cx="63" cy="49" rx="3.2" ry="1.8" fill="#f79d84" fill-opacity="0.7" />
  <path d="M44 51c2.2 2.4 5.8 2.4 8 0" fill="none" stroke="#3a281d" stroke-width="2.4" stroke-linecap="round" />
  <!-- Tiny mug / star badge -->
  <circle cx="71" cy="70" r="6" fill="#ffe07d" stroke="#3a281d" stroke-width="2.2" />
  <path d="M71 66.5l1.1 2.3 2.5.4-1.8 1.7.4 2.5-2.2-1.2-2.2 1.2.4-2.5-1.8-1.7 2.5-.4z" fill="#d96b38" />
</svg>
`.trim();
*/
import myAvatar from './my-avatar.png'
export const FLOATING_MASCOT_SRC = myAvatar;//`data:image/svg+xml;utf8,${encodeURIComponent(MASCOT_SVG)}`;
