import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface ScreenSizeWarningModalProps {
  isOpen: boolean;
  onDismiss: () => void;
}

export const ScreenSizeWarningModal: React.FC<ScreenSizeWarningModalProps> = ({
  isOpen,
  onDismiss,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.header
          role="status"
          aria-label="Screen size notice"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-x-0 top-0 z-[2147483647] border-b px-3 py-2.5 backdrop-blur-md sm:px-5"
          style={{
            zIndex: 2147483647,
            backgroundColor: 'rgba(255, 237, 213, 0.67)',
            borderColor: 'rgba(217, 119, 66, 0.55)',
            color: '#713f12',
            boxShadow: '0 8px 24px rgba(80, 40, 12, 0.2)',
          }}
        >
          <div className="mx-auto flex max-w-7xl items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-sm font-extrabold">Quick heads up</h2>
              <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                This website is best viewed in a desktop view! taller or wider
                screen.
              </p>
              <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                The website will work a bit different for you because you are
                viewing in a shorter or narrower view.
              </p>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss screen size notice"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-orange-100"
              style={{
                borderColor: 'rgba(124, 45, 18, 0.3)',
                color: '#713f12',
              }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
};
