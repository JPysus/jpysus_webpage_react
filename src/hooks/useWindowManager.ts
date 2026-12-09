import { useCallback, useEffect, useRef, useState } from 'react';
import {
  OS_APPS,
  OS_APPS_MAP,
  TASKBAR_HEIGHT,
  type AppId,
  type WindowInstanceState,
} from '../types/os';
import { soundFx } from '../utils/soundFx';

function clampWindowRect(
  x: number,
  y: number,
  width: number,
  height: number,
  viewportW: number,
  viewportH: number,
) {
  const margin = 10;
  const maxWidth = Math.max(320, viewportW - margin * 2);
  const maxHeight = Math.max(260, viewportH - TASKBAR_HEIGHT - margin * 2);

  const clampedWidth = Math.min(width, maxWidth);
  const clampedHeight = Math.min(height, maxHeight);

  const maxX = Math.max(margin, viewportW - clampedWidth - margin);
  const maxY = Math.max(margin, viewportH - TASKBAR_HEIGHT - clampedHeight - margin);

  return {
    x: Math.min(maxX, Math.max(margin, x)),
    y: Math.min(maxY, Math.max(margin, y)),
    width: clampedWidth,
    height: clampedHeight,
  };
}

export function useWindowManager() {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  const [windows, setWindows] = useState<Record<AppId, WindowInstanceState>>(
    () => ({} as Record<AppId, WindowInstanceState>),
  );
  const [activeMobileApp, setActiveMobileApp] = useState<AppId | null>(null);
  const zCounterRef = useRef(20);
  const cascadeCountRef = useRef(0);

  // Sync media query for < 768px mobile adaptation
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');

    const handleChange = (matches: boolean) => {
      setIsMobile(matches);
      if (matches) {
        // Close desktop floating windows cleanly when transitioning to mobile
        setWindows({} as Record<AppId, WindowInstanceState>);
      } else {
        setActiveMobileApp(null);
      }
    };

    handleChange(mq.matches);

    const listener = (e: MediaQueryListEvent) => handleChange(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  // Re-clamp open desktop windows if browser viewport resizes
  useEffect(() => {
    if (isMobile) return;
    const handleResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setWindows((prev) => {
        const next: Record<AppId, WindowInstanceState> = { ...prev };
        let changed = false;
        (Object.keys(next) as AppId[]).forEach((id) => {
          const win = next[id];
          if (!win || !win.isOpen) return;
          const clamped = clampWindowRect(
            win.x,
            win.y,
            win.width,
            win.height,
            vw,
            vh,
          );
          if (
            clamped.x !== win.x ||
            clamped.y !== win.y ||
            clamped.width !== win.width ||
            clamped.height !== win.height
          ) {
            next[id] = { ...win, ...clamped };
            changed = true;
          }
        });
        return changed ? next : prev;
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobile]);

  const openApp = useCallback(
    (id: AppId) => {
      if (isMobile) {
        soundFx.play('windowOpen');
        setActiveMobileApp(id);
        return;
      }

      setWindows((prev) => {
        const existing = prev[id];
        zCounterRef.current += 1;
        const nextZ = zCounterRef.current;

        if (existing && existing.isOpen) {
          if (existing.isMinimized) {
            soundFx.play('maximize');
          } else {
            soundFx.play('click');
          }
          return {
            ...prev,
            [id]: {
              ...existing,
              isMinimized: false,
              zIndex: nextZ,
            },
          };
        }

        const appDef = OS_APPS_MAP[id];
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        const step = cascadeCountRef.current % 6;
        cascadeCountRef.current += 1;

        const baseX = Math.max(136, Math.round(vw * 0.14));
        const baseY = Math.max(24, Math.round(vh * 0.08));

        const rect = clampWindowRect(
          baseX + step * 34,
          baseY + step * 30,
          appDef.defaultSize.width,
          appDef.defaultSize.height,
          vw,
          vh,
        );

        soundFx.play('windowOpen');

        return {
          ...prev,
          [id]: {
            id,
            isOpen: true,
            isMinimized: false,
            isMaximized: false,
            zIndex: nextZ,
            ...rect,
          },
        };
      });
    },
    [isMobile],
  );

  const focusWindow = useCallback((id: AppId) => {
    setWindows((prev) => {
      const existing = prev[id];
      if (!existing || !existing.isOpen) return prev;
      if (existing.zIndex === zCounterRef.current && !existing.isMinimized) {
        return prev;
      }
      zCounterRef.current += 1;
      return {
        ...prev,
        [id]: {
          ...existing,
          isMinimized: false,
          zIndex: zCounterRef.current,
        },
      };
    });
  }, []);

  const closeWindow = useCallback((id: AppId) => {
    soundFx.play('windowClose');
    setWindows((prev) => {
      if (!prev[id]) return prev;
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  }, []);

  const minimizeWindow = useCallback((id: AppId) => {
    soundFx.play('minimize');
    setWindows((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      return {
        ...prev,
        [id]: {
          ...existing,
          isMinimized: true,
        },
      };
    });
  }, []);

  const toggleMaximizeWindow = useCallback((id: AppId) => {
    soundFx.play('maximize');
    setWindows((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      zCounterRef.current += 1;
      return {
        ...prev,
        [id]: {
          ...existing,
          isMaximized: !existing.isMaximized,
          isMinimized: false,
          zIndex: zCounterRef.current,
        },
      };
    });
  }, []);

  const updateWindowPosition = useCallback((id: AppId, x: number, y: number) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    setWindows((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const clamped = clampWindowRect(
        x,
        y,
        existing.width,
        existing.height,
        vw,
        vh,
      );
      return {
        ...prev,
        [id]: {
          ...existing,
          x: clamped.x,
          y: clamped.y,
        },
      };
    });
  }, []);

  const handleTaskbarTabClick = useCallback((id: AppId) => {
    setWindows((prev) => {
      const existing = prev[id];
      if (!existing) return prev;

      const highestVisibleZ = Object.values(prev).reduce((maxZ, win) => {
        if (win && win.isOpen && !win.isMinimized) {
          return Math.max(maxZ, win.zIndex);
        }
        return maxZ;
      }, 0);

      if (!existing.isMinimized && existing.zIndex === highestVisibleZ) {
        soundFx.play('minimize');
        return {
          ...prev,
          [id]: {
            ...existing,
            isMinimized: true,
          },
        };
      }

      zCounterRef.current += 1;
      soundFx.play(existing.isMinimized ? 'maximize' : 'click');
      return {
        ...prev,
        [id]: {
          ...existing,
          isMinimized: false,
          zIndex: zCounterRef.current,
        },
      };
    });
  }, []);

  const closeMobileApp = useCallback(() => {
    soundFx.play('windowClose');
    setActiveMobileApp(null);
  }, []);

  const openWindowsList = OS_APPS.map((app) => windows[app.id]).filter(
    (w): w is WindowInstanceState => Boolean(w && w.isOpen),
  );

  const focusedWindowId =
    openWindowsList
      .filter((w) => !w.isMinimized)
      .sort((a, b) => b.zIndex - a.zIndex)[0]?.id ?? null;

  return {
    isMobile,
    windows: openWindowsList,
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
  };
}
