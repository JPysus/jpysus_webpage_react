import React from 'react';
import { AnimatePresence } from 'framer-motion';
import type { AppId, WindowInstanceState } from '../types/os';
import { OSWindow } from './OSWindow';

interface WindowManagerProps {
  windows: WindowInstanceState[];
  focusedWindowId: AppId | null;
  onFocus: (id: AppId) => void;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onToggleMaximize: (id: AppId) => void;
  onMove: (id: AppId, x: number, y: number) => void;
}

export const WindowManager: React.FC<WindowManagerProps> = ({
  windows,
  focusedWindowId,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
}) => {
  return (
    <AnimatePresence>
      {windows
        .filter((win) => !win.isMinimized)
        .map((win) => (
          <OSWindow
            key={win.id}
            win={win}
            isFocused={win.id === focusedWindowId}
            onFocus={onFocus}
            onClose={onClose}
            onMinimize={onMinimize}
            onToggleMaximize={onToggleMaximize}
            onMove={onMove}
          />
        ))}
    </AnimatePresence>
  );
};
