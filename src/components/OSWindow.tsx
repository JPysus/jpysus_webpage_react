import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Minimize2, Minus, X } from 'lucide-react';
import {
  OS_APPS_MAP,
  TASKBAR_HEIGHT,
  type AppId,
  type WindowInstanceState,
} from '../types/os';
import { AppIconSvg } from './AppIconSvg';
import { WindowContent } from './windows/WindowContent';

interface OSWindowProps {
  win: WindowInstanceState;
  isFocused: boolean;
  onFocus: (id: AppId) => void;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onToggleMaximize: (id: AppId) => void;
  onMove: (id: AppId, x: number, y: number) => void;
}

export const OSWindow: React.FC<OSWindowProps> = ({
  win,
  isFocused,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
}) => {
  const appDef = OS_APPS_MAP[win.id];
  const [isDragging, setIsDragging] = useState(false);
  const dragOriginRef = useRef<{
    pointerX: number;
    pointerY: number;
    winX: number;
    winY: number;
  } | null>(null);

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      const origin = dragOriginRef.current;
      if (!origin) return;
      const dx = e.clientX - origin.pointerX;
      const dy = e.clientY - origin.pointerY;
      onMove(win.id, origin.winX + dx, origin.winY + dy);
    };

    const handlePointerUp = () => {
      dragOriginRef.current = null;
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [isDragging, onMove, win.id]);

  const handleTitleBarPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    onFocus(win.id);
    if (win.isMaximized || e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button')) return;

    e.preventDefault();
    dragOriginRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      winX: win.x,
      winY: win.y,
    };
    setIsDragging(true);
  };

  const windowStyle: React.CSSProperties = win.isMaximized
    ? {
        left: 8,
        top: 8,
        width: 'calc(100vw - 16px)',
        height: `calc(100vh - ${TASKBAR_HEIGHT + 16}px)`,
        zIndex: win.zIndex,
      }
    : {
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        zIndex: win.zIndex,
      };

  return (
    <motion.section
      role="dialog"
      aria-label={appDef.title}
      initial={{ opacity: 0, scale: 0.94, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 10 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      onPointerDown={() => onFocus(win.id)}
      className="fixed flex flex-col overflow-hidden rounded-2xl border backdrop-blur-md"
      style={{
        ...windowStyle,
        backgroundColor: 'var(--os-surface)',
        borderColor: isFocused
          ? 'var(--os-border-strong)'
          : 'var(--os-border)',
        boxShadow: isFocused
          ? '0 22px 52px rgba(20, 14, 10, 0.32)'
          : 'var(--os-shadow)',
      }}
    >
      {/* Window Title Bar */}
      <header
        onPointerDown={handleTitleBarPointerDown}
        onDoubleClick={(e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          onToggleMaximize(win.id);
        }}
        className={`flex h-11 shrink-0 items-center justify-between gap-2 border-b px-3.5 select-none ${
          win.isMaximized
            ? 'cursor-default'
            : isDragging
              ? 'cursor-grabbing'
              : 'cursor-grab'
        }`}
        style={{
          backgroundColor: 'var(--os-surface-subtle)',
          borderColor: 'var(--os-border)',
        }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <AppIconSvg appId={win.id} className="h-5 w-5 shrink-0" />
          <span
            className="truncate text-sm font-bold"
            style={{ color: 'var(--os-text)' }}
          >
            {appDef.title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => onMinimize(win.id)}
            aria-label={`Minimize ${appDef.title}`}
            title="Minimize"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:brightness-95"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border)',
              color: 'var(--os-text)',
            }}
          >
            <Minus className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onToggleMaximize(win.id)}
            aria-label={
              win.isMaximized
                ? `Restore ${appDef.title}`
                : `Maximize ${appDef.title}`
            }
            title={win.isMaximized ? 'Restore' : 'Maximize'}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:brightness-95"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border)',
              color: 'var(--os-text)',
            }}
          >
            {win.isMaximized ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onClose(win.id)}
            aria-label={`Close ${appDef.title}`}
            title="Close"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:bg-rose-500 hover:text-white"
            style={{
              backgroundColor: 'var(--os-surface-elevated)',
              borderColor: 'var(--os-border)',
              color: 'var(--os-text)',
            }}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* Window Content Body */}
      <div className="cozy-scroll min-h-0 flex-1 overflow-y-auto p-4 sm:p-5 select-text">
        <WindowContent appId={win.id} />
      </div>
    </motion.section>
  );
};
