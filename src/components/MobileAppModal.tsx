import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { OS_APPS_MAP, TASKBAR_HEIGHT, type AppId } from '../types/os';
import { AppIconSvg } from './AppIconSvg';
import { WindowContent } from './windows/WindowContent';

interface MobileAppModalProps {
  activeAppId: AppId | null;
  onClose: () => void;
}

export const MobileAppModal: React.FC<MobileAppModalProps> = ({
  activeAppId,
  onClose,
}) => {
  useEffect(() => {
    if (!activeAppId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeAppId, onClose]);

  const appDef = activeAppId ? OS_APPS_MAP[activeAppId] : null;

  return (
    <AnimatePresence>
      {activeAppId && appDef && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-x-0 top-0 z-40 flex flex-col bg-black/45 p-2.5 backdrop-blur-sm"
          style={{ bottom: TASKBAR_HEIGHT }}
          onClick={onClose}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-label={appDef.title}
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-full flex-col overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              backgroundColor: 'var(--os-surface)',
              borderColor: 'var(--os-border-strong)',
            }}
          >
            <header
              className="flex h-12 shrink-0 items-center justify-between gap-2 border-b px-4"
              style={{
                backgroundColor: 'var(--os-surface-subtle)',
                borderColor: 'var(--os-border)',
              }}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <AppIconSvg appId={activeAppId} className="h-6 w-6 shrink-0" />
                <div className="min-w-0">
                  <h2
                    className="truncate text-sm font-bold"
                    style={{ color: 'var(--os-text)' }}
                  >
                    {appDef.title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${appDef.title}`}
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border"
                style={{
                  backgroundColor: 'var(--os-surface-elevated)',
                  borderColor: 'var(--os-border)',
                  color: 'var(--os-text)',
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="cozy-scroll min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-3.5 select-text">
              <WindowContent appId={activeAppId} />
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
