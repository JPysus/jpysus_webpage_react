import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ExternalLink,
  FileText,
  Github,
  Home,
  Linkedin,
  Monitor,
  Moon,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';
import {
  useTimeTheme,
  type ThemeMode,
} from '../context/ThemeContext';
import {
  OS_APPS,
  OS_APPS_MAP,
  TASKBAR_HEIGHT,
  type AppId,
  type WindowInstanceState,
} from '../types/os';
import { soundFx } from '../utils/soundFx';
import { AppIconSvg } from './AppIconSvg';

interface TaskbarProps {
  isMobile: boolean;
  isCompactViewport: boolean;
  windows: WindowInstanceState[];
  focusedWindowId: AppId | null;
  activeMobileApp: AppId | null;
  onOpenApp: (id: AppId) => void;
  onTabClick: (id: AppId) => void;
  onCloseMobileApp: () => void;
}

const THEME_OPTIONS: {
  id: ThemeMode;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'normal', label: 'Normal', Icon: Monitor },
  { id: 'light', label: 'Light', Icon: Sun },
  { id: 'dark', label: 'Dark', Icon: Moon },
];

const LINK_ICONS = {
  github: Github,
  linkedin: Linkedin,
  resume: FileText,
} as const;

export const Taskbar: React.FC<TaskbarProps> = ({
  isMobile,
  isCompactViewport,
  windows,
  focusedWindowId,
  activeMobileApp,
  onOpenApp,
  onTabClick,
  onCloseMobileApp,
}) => {
  const { mode, setMode } = useTimeTheme();
  const [startOpen, setStartOpen] = useState(false);
  const [muted, setMuted] = useState<boolean>(() => soundFx.isMuted());
  const [clockText, setClockText] = useState<string>(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  );
  const startMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateClock = () => {
      setClockText(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      );
    };
    updateClock();
    const id = window.setInterval(updateClock, 10_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!startOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        startMenuRef.current &&
        !startMenuRef.current.contains(e.target as Node)
      ) {
        setStartOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setStartOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [startOpen]);

  const handleThemeChange = (nextMode: ThemeMode) => {
    soundFx.play('click');
    setMode(nextMode);
  };

  const handleToggleMute = () => {
    const nextMuted = soundFx.toggleMute();
    setMuted(nextMuted);
  };

  return (
    <div ref={startMenuRef}>
      {isCompactViewport && !startOpen && !activeMobileApp && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-[70] flex flex-col items-start gap-0.5 whitespace-nowrap"
          style={{ left: 8, bottom: TASKBAR_HEIGHT + 2, color: 'var(--os-accent)' }}
        >
          <span
            className="rounded-full border px-2.5 py-1 text-[10px] font-extrabold shadow-lg backdrop-blur-md"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border-strong)',
            }}
          >
            CLICK FOR MORE DETAILS
          </span>
          <ArrowDown className="ml-8 h-5 w-5" strokeWidth={3} />
        </div>
      )}

      {/* Start / Home Launcher Menu */}
      <AnimatePresence>
        {startOpen && (
          <motion.aside
            role="menu"
            aria-label="Start Launcher Menu"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="fixed left-2.5 z-50 w-[min(320px,calc(100vw-20px))] overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-md"
            style={{
              bottom: TASKBAR_HEIGHT + 8,
              backgroundColor: 'var(--os-surface)',
              borderColor: 'var(--os-border-strong)',
              color: 'var(--os-text)',
            }}
          >
            {/* Start header */}
            <div
              className="border-b px-4 py-3"
              style={{
                backgroundColor: 'var(--os-surface-subtle)',
                borderColor: 'var(--os-border)',
              }}
            >
              <p className="text-sm font-extrabold">
                {PORTFOLIO_OWNER.fullName}
              </p>
              <p
                className="text-xs"
                style={{ color: 'var(--os-text-muted)' }}
              >
                JM&apos;s Cozy OS · Full Stack Developer
              </p>
            </div>

            {/* Quick App Launcher */}
            <div className="space-y-1 p-2">
              {OS_APPS.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onOpenApp(app.id);
                    setStartOpen(false);
                  }}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors hover:brightness-95"
                  style={{
                    backgroundColor: 'var(--os-surface-elevated)',
                  }}
                >
                  <AppIconSvg appId={app.id} className="h-7 w-7 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold">{app.title}</p>
                    <p
                      className="truncate text-[11px]"
                      style={{ color: 'var(--os-text-muted)' }}
                    >
                      {app.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Theme Mode & Quick External Links */}
            <div
              className="space-y-2.5 border-t px-3 py-3"
              style={{
                backgroundColor: 'var(--os-surface-subtle)',
                borderColor: 'var(--os-border)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-[11px] font-bold uppercase"
                  style={{ color: 'var(--os-text-muted)' }}
                >
                  Theme
                </span>
                <div className="flex items-center gap-1">
                  {THEME_OPTIONS.map(({ id, label, Icon }) => {
                    const active = mode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleThemeChange(id)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold"
                        style={{
                          backgroundColor: active
                            ? 'var(--os-accent)'
                            : 'var(--os-surface-elevated)',
                          borderColor: active
                            ? 'var(--os-accent)'
                            : 'var(--os-border)',
                          color: active
                            ? 'var(--os-accent-contrast)'
                            : 'var(--os-text)',
                        }}
                      >
                        <Icon className="h-3 w-3" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {PORTFOLIO_OWNER.quickLinks.map((link) => {
                  const Icon = LINK_ICONS[link.id];
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        soundFx.play('click');
                        setStartOpen(false);
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold"
                      style={{
                        backgroundColor: 'var(--os-surface-elevated)',
                        borderColor: 'var(--os-border)',
                        color: 'var(--os-text)',
                      }}
                    >
                      <Icon className="h-3 w-3" />
                      <span>{link.label}</span>
                      <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Fixed Bottom Taskbar */}
      <footer
        aria-label="Desktop Taskbar"
        className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between gap-2 border-t px-2.5 backdrop-blur-md sm:px-3.5"
        style={{
          height: TASKBAR_HEIGHT,
          backgroundColor: 'var(--os-taskbar-bg)',
          borderColor: 'var(--os-border)',
        }}
      >
        {/* Left: Start / Home Button + Open Window Tabs */}
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundFx.play('pop');
              setStartOpen((prev) => !prev);
            }}
            aria-expanded={startOpen}
            aria-label="Toggle Start Menu"
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-transform active:scale-95"
            style={{
              backgroundColor: startOpen
                ? 'var(--os-accent)'
                : 'var(--os-surface-elevated)',
              borderColor: startOpen
                ? 'var(--os-accent)'
                : 'var(--os-border-strong)',
              color: startOpen
                ? 'var(--os-accent-contrast)'
                : 'var(--os-text)',
            }}
          >
            <Home className="h-3.5 w-3.5" />
            <span>JM OS</span>
          </button>

          {/* Desktop open-window tabs */}
          {!isMobile && (
            <div
              aria-label="Open Windows"
              className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto"
            >
              {windows.map((win) => {
                const app = OS_APPS_MAP[win.id];
                const isActive =
                  focusedWindowId === win.id && !win.isMinimized;
                return (
                  <button
                    key={win.id}
                    type="button"
                    onClick={() => onTabClick(win.id)}
                    className="inline-flex max-w-[160px] shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors"
                    style={{
                      backgroundColor: isActive
                        ? 'var(--os-surface-elevated)'
                        : 'var(--os-surface-subtle)',
                      borderColor: isActive
                        ? 'var(--os-accent)'
                        : 'var(--os-border)',
                      color: 'var(--os-text)',
                      opacity: win.isMinimized ? 0.72 : 1,
                    }}
                  >
                    <AppIconSvg appId={win.id} className="h-4 w-4 shrink-0" />
                    <span className="truncate">{app.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Mobile active app indicator */}
          {isMobile && activeMobileApp && (
            <button
              type="button"
              onClick={onCloseMobileApp}
              aria-label={`Close ${OS_APPS_MAP[activeMobileApp].title}`}
              title={OS_APPS_MAP[activeMobileApp].title}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-2 py-1.5 text-xs font-bold sm:px-2.5"
              style={{
                backgroundColor: 'var(--os-surface-elevated)',
                borderColor: 'var(--os-accent)',
                color: 'var(--os-text)',
              }}
            >
              <AppIconSvg
                appId={activeMobileApp}
                className="h-4 w-4 shrink-0"
              />
              <span className="hidden truncate sm:inline">
                {OS_APPS_MAP[activeMobileApp].shortTitle}
              </span>
            </button>
          )}
        </div>

        {/* Right: 3-Way Theme Toggle, Mute Toggle, Live Clock */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label="Theme Mode"
            className="flex items-center rounded-xl border p-0.5"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border)',
            }}
          >
            {THEME_OPTIONS.map(({ id, label, Icon }) => {
              const active = mode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleThemeChange(id)}
                  aria-pressed={active}
                  title={`${label} Theme`}
                  aria-label={`${label} Theme`}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition-colors"
                  style={{
                    backgroundColor: active
                      ? 'var(--os-accent)'
                      : 'transparent',
                    color: active
                      ? 'var(--os-accent-contrast)'
                      : 'var(--os-text)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden lg:inline">{label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            title={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border transition-colors"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border)',
              color: 'var(--os-text)',
            }}
          >
            {muted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>

          <div
            aria-label="Local Clock"
            title={new Date().toLocaleDateString()}
            className="rounded-xl border px-2.5 py-1.5 font-mono text-[11px] font-bold sm:text-xs"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border)',
              color: 'var(--os-text)',
            }}
          >
            {clockText}
          </div>
        </div>
      </footer>
    </div>
  );
};
