import React from 'react';
import { motion } from 'framer-motion';
import { OS_APPS, type AppId } from '../types/os';
import { AppIconSvg } from './AppIconSvg';

interface DesktopIconsProps {
  isCompactViewport: boolean;
  openAppIds: AppId[];
  focusedAppId: AppId | null;
  onOpenApp: (id: AppId) => void;
}

export const DesktopIcons: React.FC<DesktopIconsProps> = ({
  isCompactViewport,
  openAppIds,
  focusedAppId,
  onOpenApp,
}) => {
  return (
    <nav
      aria-label="Desktop Applications"
      className={
        isCompactViewport
          ? 'hidden'
          : 'pointer-events-none absolute inset-x-auto top-5 bottom-auto left-5 z-10 mt-8 flex flex-col items-start gap-3'
      }
    >
      {OS_APPS.map((app, index) => {
        const isOpen = openAppIds.includes(app.id);
        const isFocused = focusedAppId === app.id;

        return (
          <motion.button
            key={app.id}
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04, duration: 0.28 }}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onOpenApp(app.id)}
            onDoubleClick={() => onOpenApp(app.id)}
            className="pointer-events-auto group flex w-[98px] cursor-pointer flex-col items-center gap-1.5 rounded-2xl border px-2 py-2.5 text-center backdrop-blur-md transition-colors focus:outline-none focus-visible:ring-2 md:w-[96px]"
            style={{
              backgroundColor: isFocused
                ? 'var(--os-surface-elevated)'
                : 'var(--os-surface)',
              borderColor: isFocused
                ? 'var(--os-accent)'
                : 'var(--os-border)',
              boxShadow: 'var(--os-shadow)',
              color: 'var(--os-text)',
            }}
          >
            <div className="relative flex items-center justify-center">
              <AppIconSvg
                appId={app.id}
                className="h-9 w-9 transition-transform group-hover:scale-105 md:h-10 md:w-10"
              />
              {isOpen && (
                <span
                  aria-label="Running app indicator"
                  className="absolute -right-1 -bottom-0.5 h-2.5 w-2.5 rounded-full border"
                  style={{
                    backgroundColor: 'var(--os-accent)',
                    borderColor: 'var(--os-surface-elevated)',
                  }}
                />
              )}
            </div>

            <span className="line-clamp-2 text-[11px] font-bold leading-tight">
              {app.title}
            </span>
          </motion.button>
        );
      })}
    </nav>
  );
};
