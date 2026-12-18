import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { ISourceOptions } from '@tsparticles/engine';
import { FileText, Github, Linkedin, Sparkles } from 'lucide-react';
import { FLOATING_MASCOT_SRC } from '../assets/floatingMascot';
import { PORTFOLIO_OWNER } from '../data/portfolioData';
import { useTimeTheme, type SkyPhase } from '../context/ThemeContext';
import { soundFx } from '../utils/soundFx';

interface StarPoint {
  id: number;
  top: string;
  left: string;
  size: number;
  delay: number;
  duration: number;
}

const STARS: StarPoint[] = [
  { id: 1, top: '8%', left: '12%', size: 3, delay: 0.2, duration: 3.1 },
  { id: 2, top: '14%', left: '28%', size: 2, delay: 1.1, duration: 2.6 },
  { id: 3, top: '7%', left: '44%', size: 3.5, delay: 0.6, duration: 3.8 },
  { id: 4, top: '19%', left: '58%', size: 2.2, delay: 1.8, duration: 2.9 },
  { id: 5, top: '10%', left: '72%', size: 3, delay: 0.4, duration: 3.4 },
  { id: 6, top: '22%', left: '86%', size: 2.5, delay: 1.3, duration: 2.7 },
  { id: 7, top: '27%', left: '18%', size: 2, delay: 0.9, duration: 3.6 },
  { id: 8, top: '31%', left: '36%', size: 2.8, delay: 1.5, duration: 3.0 },
  { id: 9, top: '25%', left: '66%', size: 2, delay: 0.1, duration: 2.5 },
  { id: 10, top: '16%', left: '92%', size: 3, delay: 1.9, duration: 3.3 },
  { id: 11, top: '35%', left: '8%', size: 2.2, delay: 0.7, duration: 2.8 },
  { id: 12, top: '33%', left: '79%', size: 2.5, delay: 1.2, duration: 3.5 },
];

const SKY_LABELS: Record<SkyPhase, string> = {
  dawn: 'Cozy Dawn',
  day: 'Sunny Day',
  golden: 'Golden Hour',
  dusk: 'Warm Dusk',
  night: 'Starry Night',
};

const MASCOT_LINES = [
  'Building cozy, reliable systems!',
  'Click an app to explore my work.',
  'Powered by coffee & clean TypeScript.',
  'Terraria sky tracks your local time!',
];

const QUICK_LINK_ICONS = {
  github: Github,
  linkedin: Linkedin,
  resume: FileText,
} as const;

export const DesktopCanvas: React.FC = () => {
  const { palette, skyPhase, isSunActive, celestialProgress, mode } =
    useTimeTheme();
  const [particlesReady, setParticlesReady] = useState(false);
  const [buddyQuoteIdx, setBuddyQuoteIdx] = useState<number | null>(null);
  const buddyQuoteTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      if (active) {
        setParticlesReady(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(
    () => () => {
      if (buddyQuoteTimeoutRef.current !== null) {
        window.clearTimeout(buddyQuoteTimeoutRef.current);
      }
    },
    [],
  );

  const particleOptions = useMemo<ISourceOptions>(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        number: {
          value: 7,
          density: {
            enable: true,
          },
        },
        shape: {
          type: 'image',
          options: {
            image: [
              {
                src: FLOATING_MASCOT_SRC,
                width: 96,
                height: 96,
              },
            ],
          },
        },
        opacity: {
          value: { min: 0.2, max: 0.42 },
        },
        size: {
          value: { min: 18, max: 30 },
        },
        rotate: {
          value: { min: -12, max: 12 },
          animation: {
            enable: true,
            speed: 4,
            sync: false,
          },
        },
        move: {
          enable: true,
          speed: 0.75,
          direction: 'top-right',
          random: true,
          straight: false,
          outModes: {
            default: 'out',
          },
        },
      },
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: 'bubble',
          },
        },
        modes: {
          bubble: {
            distance: 110,
            duration: 1.4,
            size: 36,
            opacity: 0.68,
          },
        },
      },
    }),
    [],
  );

  // Terraria-inspired celestial arc coordinates (upper sky band)
  const arcX = 10 + celestialProgress * 80;
  const arcLift = Math.sin(celestialProgress * Math.PI);
  const arcY = 30 - arcLift * 18;

  const handleBuddyClick = () => {
    soundFx.play('pop');
    setBuddyQuoteIdx((prev) =>
      prev === null ? 0 : (prev + 1) % MASCOT_LINES.length,
    );
    if (buddyQuoteTimeoutRef.current !== null) {
      window.clearTimeout(buddyQuoteTimeoutRef.current);
    }
    buddyQuoteTimeoutRef.current = window.setTimeout(() => {
      setBuddyQuoteIdx(null);
      buddyQuoteTimeoutRef.current = null;
    }, 4_000);
  };

  return (
    <div
      aria-label="Cozy Desktop OS Wallpaper Canvas"
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${palette.gradientTop} 0%, ${palette.gradientMid} 54%, ${palette.gradientBottom} 100%)`,
        transition: 'background 900ms ease',
      }}
    >
      {/* Twinkling stars (visible at dawn, dusk, and night) */}
      {palette.starOpacity > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{ opacity: palette.starOpacity }}
        >
          {STARS.map((star) => (
            <motion.span
              key={star.id}
              className="absolute rounded-full bg-amber-100 shadow-[0_0_8px_rgba(255,244,200,0.85)]"
              style={{
                top: star.top,
                left: star.left,
                width: star.size,
                height: star.size,
              }}
              animate={{
                opacity: [0.35, 1, 0.35],
                scale: [0.9, 1.25, 0.9],
              }}
              transition={{
                duration: star.duration,
                delay: star.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Terraria-inspired Sun & Moon Celestial Arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <motion.div
          className="absolute -translate-x-1/2 -translate-y-1/2"
          animate={{
            left: `${arcX}%`,
            top: `${arcY}%`,
          }}
          transition={{
            type: 'spring',
            stiffness: 42,
            damping: 18,
          }}
        >
          <AnimatePresence mode="wait">
            {isSunActive ? (
              <motion.div
                key="cozy-sun"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="relative flex items-center justify-center"
              >
                <motion.div
                  className="absolute h-28 w-28 rounded-full bg-amber-300/35 blur-xl"
                  animate={{ scale: [1, 1.14, 1] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.svg
                  width="76"
                  height="76"
                  viewBox="0 0 80 80"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 75, repeat: Infinity, ease: 'linear' }}
                >
                  <g fill="#ffd166" stroke="#e08e36" strokeWidth="2">
                    <polygon points="40,2 46,16 34,16" />
                    <polygon points="40,78 46,64 34,64" />
                    <polygon points="2,40 16,34 16,46" />
                    <polygon points="78,40 64,34 64,46" />
                    <polygon points="13,13 25,19 19,25" />
                    <polygon points="67,67 55,61 61,55" />
                    <polygon points="67,13 61,25 55,19" />
                    <polygon points="13,67 19,55 25,61" />
                  </g>
                  <circle
                    cx="40"
                    cy="40"
                    r="21"
                    fill="#ffe07d"
                    stroke="#d97b29"
                    strokeWidth="2.5"
                  />
                  <circle cx="34" cy="37" r="2" fill="#7c4716" />
                  <circle cx="46" cy="37" r="2" fill="#7c4716" />
                  <path
                    d="M36 44c2.2 2 5.8 2 8 0"
                    fill="none"
                    stroke="#7c4716"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </motion.svg>
              </motion.div>
            ) : (
              <motion.div
                key="cozy-moon"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="relative flex items-center justify-center"
              >
                <motion.div
                  className="absolute h-24 w-24 rounded-full bg-indigo-200/25 blur-xl"
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                />
                <svg width="70" height="70" viewBox="0 0 80 80">
                  <circle
                    cx="40"
                    cy="40"
                    r="23"
                    fill="#f8f2d8"
                    stroke="#b8b094"
                    strokeWidth="2.5"
                  />
                  <circle cx="31" cy="33" r="4" fill="#e5ddc0" />
                  <circle cx="48" cy="46" r="5" fill="#e5ddc0" />
                  <circle cx="47" cy="29" r="2.5" fill="#e5ddc0" />
                  <circle cx="34" cy="39" r="1.8" fill="#5b5444" />
                  <circle cx="45" cy="39" r="1.8" fill="#5b5444" />
                  <path
                    d="M37 45c1.8 1.6 4.2 1.6 6 0"
                    fill="none"
                    stroke="#5b5444"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Drifting minimal SVG clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-2/3 overflow-hidden"
        style={{ opacity: palette.cloudOpacity }}
      >
        <motion.svg
          width="150"
          height="58"
          viewBox="0 0 150 58"
          className="absolute top-[13%]"
          initial={{ x: '-18vw' }}
          animate={{ x: '112vw' }}
          transition={{ duration: 56, repeat: Infinity, ease: 'linear' }}
        >
          <path
            d="M25 48h98a16 16 0 0 0 2-31.8A24 24 0 0 0 79 12a20 20 0 0 0-37 8A14 14 0 0 0 25 48Z"
            fill={palette.cloudFill}
          />
        </motion.svg>

        <motion.svg
          width="115"
          height="46"
          viewBox="0 0 150 58"
          className="absolute top-[25%]"
          initial={{ x: '-25vw' }}
          animate={{ x: '115vw' }}
          transition={{
            duration: 74,
            delay: 12,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <path
            d="M25 48h98a16 16 0 0 0 2-31.8A24 24 0 0 0 79 12a20 20 0 0 0-37 8A14 14 0 0 0 25 48Z"
            fill={palette.cloudFill}
          />
        </motion.svg>

        <motion.svg
          width="135"
          height="52"
          viewBox="0 0 150 58"
          className="absolute top-[8%]"
          initial={{ x: '32vw' }}
          animate={{ x: '118vw' }}
          transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
        >
          <path
            d="M25 48h98a16 16 0 0 0 2-31.8A24 24 0 0 0 79 12a20 20 0 0 0-37 8A14 14 0 0 0 25 48Z"
            fill={palette.cloudFill}
          />
        </motion.svg>
      </div>

      {/* Floating Mascot Image Particle Emitter (@tsparticles/react) */}
      {particlesReady && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <Particles
            id="cozy-mascot-particles"
            className="h-full w-full"
            options={particleOptions}
          />
        </div>
      )}

      {/* Layered Cozy Horizon Hills & Desk Silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-44 sm:h-56"
      >
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0,192 C240,128 420,240 720,176 C1020,112 1220,218 1440,160 L1440,320 L0,320 Z"
            fill={palette.hillBack}
            style={{ transition: 'fill 900ms ease' }}
          />
          <path
            d="M0,224 C300,265 560,160 880,218 C1140,264 1300,190 1440,224 L1440,320 L0,320 Z"
            fill={palette.hillMid}
            style={{ transition: 'fill 900ms ease' }}
          />
          <path
            d="M0,266 C340,234 690,296 1060,256 C1260,235 1360,260 1440,270 L1440,320 L0,320 Z"
            fill={palette.hillFront}
            style={{ transition: 'fill 900ms ease' }}
          />
        </svg>
      </div>

      {/* Centered Cozy Hero Banner */}
      <div className="pointer-events-none relative z-10 flex h-full w-full items-center justify-center px-4 pt-28 pb-52 md:pt-0 md:pb-16">
        <motion.section
          aria-label="Developer Introduction"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="pointer-events-auto flex w-full max-w-md flex-col items-center rounded-3xl border px-6 py-5 text-center backdrop-blur-md sm:px-10 sm:py-8"
          style={{
            backgroundColor: 'var(--os-hero-bg)',
            borderColor: 'var(--os-hero-border)',
            boxShadow: 'var(--os-shadow)',
          }}
        >
          <div
            className="mb-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
            style={{
              backgroundColor: 'var(--os-surface-subtle)',
              borderColor: 'var(--os-border)',
              color: 'var(--os-text-muted)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span>
              {mode === 'normal'
                ? `Auto Time · ${SKY_LABELS[skyPhase]}`
                : mode === 'light'
                  ? 'Day Mode'
                  : 'Night Mode'}
            </span>
          </div>

          <h1
            className="text-3xl font-extrabold tracking-tight sm:text-5xl"
            style={{ color: 'var(--os-text)' }}
          >
            {PORTFOLIO_OWNER.heroHeading}
          </h1>

          <p
            className="mt-1.5 text-sm font-medium tracking-wide uppercase sm:text-base"
            style={{ color: 'var(--os-text-muted)' }}
          >
            {PORTFOLIO_OWNER.heroSubheading}
          </p>

          <nav
            aria-label="Social and Resume Links"
            className="mt-5 flex flex-wrap items-center justify-center gap-2.5"
          >
            {PORTFOLIO_OWNER.quickLinks.map((link) => {
              const Icon = QUICK_LINK_ICONS[link.id];
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFx.play('click')}
                  className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:text-sm"
                  style={{
                    backgroundColor: 'var(--os-pill-bg)',
                    borderColor: 'var(--os-border)',
                    color: 'var(--os-text)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>
        </motion.section>
      </div>

      {/* Cute Bobbing SVG Desk Buddy in the bottom-right corner */}
      <div className="pointer-events-auto absolute right-3 bottom-16 z-10 flex flex-col items-end sm:right-7 sm:bottom-20">
        <AnimatePresence>
          {buddyQuoteIdx !== null && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.94 }}
              className="mb-2 max-w-[200px] rounded-2xl border px-3 py-2 text-xs font-medium shadow-lg"
              style={{
                backgroundColor: 'var(--os-surface-elevated)',
                borderColor: 'var(--os-border-strong)',
                color: 'var(--os-text)',
              }}
            >
              {MASCOT_LINES[buddyQuoteIdx]}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={handleBuddyClick}
          title="Say hi to JM's desk buddy!"
          aria-label="Interactive desk mascot"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.08, rotate: [-2, 3, 0] }}
          whileTap={{ scale: 0.94 }}
          className="cursor-pointer rounded-2xl border p-1.5 backdrop-blur-sm focus:outline-none focus-visible:ring-2"
          style={{
            backgroundColor: 'var(--os-surface)',
            borderColor: 'var(--os-border)',
            boxShadow: 'var(--os-shadow)',
          }}
        >
          <img
            src={FLOATING_MASCOT_SRC}
            alt="JM's cozy desk buddy"
            className="h-12 w-12 select-none sm:h-14 sm:w-14"
            draggable={false}
          />
        </motion.button>
      </div>
    </div>
  );
};
