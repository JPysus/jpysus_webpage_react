import React from 'react';
import { DesktopCanvas } from './components/DesktopCanvas';
import { DesktopIcons } from './components/DesktopIcons';
import { MobileAppModal } from './components/MobileAppModal';
import { Taskbar } from './components/Taskbar';
import { WindowManager } from './components/WindowManager';
import { ThemeProvider } from './context/ThemeContext';
import { useWindowManager } from './hooks/useWindowManager';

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

  const openAppIds = isMobile
    ? activeMobileApp
      ? [activeMobileApp]
      : []
    : windows.map((w) => w.id);

  const focusedAppId = isMobile ? activeMobileApp : focusedWindowId;

  return (
    <main className="relative h-screen w-screen overflow-hidden">
      <DesktopCanvas />

      <DesktopIcons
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

      <Taskbar
        isMobile={isMobile}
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
