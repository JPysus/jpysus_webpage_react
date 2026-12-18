import React, { useEffect, useState } from 'react';
import { DesktopCanvas } from './components/DesktopCanvas';
import { DesktopIcons } from './components/DesktopIcons';
import { MobileAppModal } from './components/MobileAppModal';
import { ScreenSizeWarningModal } from './components/ScreenSizeWarningModal';
import { SteamStatus } from './components/SteamStatus';
import { Taskbar } from './components/Taskbar';
import { WindowManager } from './components/WindowManager';
import { ThemeProvider } from './context/ThemeContext';
import { useWindowManager } from './hooks/useWindowManager';

const COMPACT_VIEWPORT_QUERY = '(max-width: 767px), (max-height: 559px)';

const CozyDesktopOS: React.FC = () => {
  const {
    isMobile,
    windows,
    focusedWindowId,
    activeMobileApp,
    openApp,
    focusWindow,
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    updateWindowPosition,
    handleTaskbarTabClick,
    closeMobileApp,
  } = useWindowManager();
  const [isCompactViewport, setIsCompactViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    window.matchMedia(COMPACT_VIEWPORT_QUERY).matches,
  );
  const [warningDismissed, setWarningDismissed] = useState(false);
  const [hasShownWarning, setHasShownWarning] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(COMPACT_VIEWPORT_QUERY);
    const updateCompactViewport = () =>
      setIsCompactViewport(mediaQuery.matches);

    updateCompactViewport();
    mediaQuery.addEventListener('change', updateCompactViewport);
    return () =>
      mediaQuery.removeEventListener('change', updateCompactViewport);
  }, []);

  useEffect(() => {
    if (isCompactViewport) {
      setHasShownWarning(true);
    }
  }, [isCompactViewport]);

  const openAppIds = isMobile
    ? activeMobileApp
      ? [activeMobileApp]
      : []
    : windows.map((w) => w.id);

  const focusedAppId = isMobile ? activeMobileApp : focusedWindowId;
  const isSteamStatusVisible = isMobile
    ? activeMobileApp === null
    : !windows.some((win) => win.isMaximized && !win.isMinimized);

  return (
    <main className="relative h-screen w-screen overflow-hidden">
      <DesktopCanvas />
      <SteamStatus isVisible={isSteamStatusVisible} />

      <DesktopIcons
        isCompactViewport={isCompactViewport}
        openAppIds={openAppIds}
        focusedAppId={focusedAppId}
        onOpenApp={openApp}
      />

      {!isMobile && (
        <WindowManager
          windows={windows}
          focusedWindowId={focusedWindowId}
          onFocus={focusWindow}
          onClose={closeWindow}
          onMinimize={minimizeWindow}
          onToggleMaximize={toggleMaximizeWindow}
          onMove={updateWindowPosition}
        />
      )}

      {isMobile && (
        <MobileAppModal
          activeAppId={activeMobileApp}
          onClose={closeMobileApp}
        />
      )}

      <ScreenSizeWarningModal
        isOpen={isCompactViewport && hasShownWarning && !warningDismissed}
        onDismiss={() => setWarningDismissed(true)}
      />

      <Taskbar
        isMobile={isMobile}
        isCompactViewport={isCompactViewport}
        windows={windows}
        focusedWindowId={focusedWindowId}
        activeMobileApp={activeMobileApp}
        onOpenApp={openApp}
        onTabClick={handleTaskbarTabClick}
        onCloseMobileApp={closeMobileApp}
      />
    </main>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <CozyDesktopOS />
    </ThemeProvider>
  );
}

export default App;
