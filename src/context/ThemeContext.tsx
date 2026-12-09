import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import SunCalc from 'suncalc';

export type ThemeMode = 'normal' | 'light' | 'dark';
export type SkyPhase = 'dawn' | 'day' | 'golden' | 'dusk' | 'night';
export type ThemeTone = 'light' | 'dark';

export interface SkyPalette {
  gradientTop: string;
  gradientMid: string;
  gradientBottom: string;
  hillBack: string;
  hillMid: string;
  hillFront: string;
  cloudFill: string;
  cloudOpacity: number;
  starOpacity: number;
}

export const SKY_PALETTES: Record<SkyPhase, SkyPalette> = {
  dawn: {
    gradientTop: '#2c3e6b',
    gradientMid: '#c47b83',
    gradientBottom: '#f7c59f',
    hillBack: '#6b5b7b',
    hillMid: '#4c4666',
    hillFront: '#2f324b',
    cloudFill: '#ffe3d8',
    cloudOpacity: 0.72,
    starOpacity: 0.32,
  },
  day: {
    gradientTop: '#63b3ed',
    gradientMid: '#9fd8f5',
    gradientBottom: '#fef3d6',
    hillBack: '#8dc29a',
    hillMid: '#68a378',
    hillFront: '#467d58',
    cloudFill: '#ffffff',
    cloudOpacity: 0.88,
    starOpacity: 0,
  },
  golden: {
    gradientTop: '#4c628d',
    gradientMid: '#e88b6b',
    gradientBottom: '#fbd18c',
    hillBack: '#7e655b',
    hillMid: '#5a4540',
    hillFront: '#3c2c2a',
    cloudFill: '#ffe7c7',
    cloudOpacity: 0.82,
    starOpacity: 0.14,
  },
  dusk: {
    gradientTop: '#1c2447',
    gradientMid: '#6e456e',
    gradientBottom: '#cf7a6c',
    hillBack: '#463854',
    hillMid: '#2e2640',
    hillFront: '#1b182c',
    cloudFill: '#d9a4a8',
    cloudOpacity: 0.5,
    starOpacity: 0.65,
  },
  night: {
    gradientTop: '#0b1024',
    gradientMid: '#15203f',
    gradientBottom: '#23335a',
    hillBack: '#1b2844',
    hillMid: '#131d33',
    hillFront: '#0b1120',
    cloudFill: '#8ba1cc',
    cloudOpacity: 0.24,
    starOpacity: 0.95,
  },
};

export interface ThemeContextValue {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  skyPhase: SkyPhase;
  tone: ThemeTone;
  palette: SkyPalette;
  isSunActive: boolean;
  celestialProgress: number;
  solarAltitude: number;
  now: Date;
}

const THEME_STORAGE_KEY = 'jm-cozy-os-theme-mode';

const ThemeContext = createContext<ThemeContextValue | null>(null);

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function readStoredMode(): ThemeMode {
  if (typeof window === 'undefined') return 'normal';
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'normal' || raw === 'light' || raw === 'dark') {
      return raw;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'normal';
}

interface SolarComputation {
  skyPhase: SkyPhase;
  tone: ThemeTone;
  isSunActive: boolean;
  celestialProgress: number;
  solarAltitude: number;
}

function computeSolarState(date: Date): SolarComputation {
  // Approximate longitude from local timezone offset so sunrise/noon/sunset align with user's local clock
  // without requesting intrusive browser geolocation permissions.
  const tzLongitude = -(date.getTimezoneOffset() / 60) * 15;
  const latitude = 14.6; // Cozy tropical/equatorial arc (Metro Manila reference)

  const times = SunCalc.getTimes(date, latitude, tzLongitude);
  const sunPos = SunCalc.getPosition(date, latitude, tzLongitude);
  const nowMs = date.getTime();

  const dawnMs = times.dawn.getTime();
  const sunriseMs = times.sunrise.getTime();
  const sunriseEndMs = times.sunriseEnd.getTime();
  const goldenHourMs = times.goldenHour.getTime();
  const sunsetMs = times.sunset.getTime();
  const duskMs = times.dusk.getTime();

  let skyPhase: SkyPhase = 'night';
  if (nowMs >= dawnMs && nowMs < sunriseEndMs) {
    skyPhase = 'dawn';
  } else if (nowMs >= sunriseEndMs && nowMs < goldenHourMs) {
    skyPhase = 'day';
  } else if (nowMs >= goldenHourMs && nowMs < sunsetMs) {
    skyPhase = 'golden';
  } else if (nowMs >= sunsetMs && nowMs < duskMs) {
    skyPhase = 'dusk';
  } else {
    skyPhase = 'night';
  }

  const isDaytime = nowMs >= sunriseMs && nowMs <= sunsetMs;
  let celestialProgress = 0.5;

  if (isDaytime) {
    const daySpan = Math.max(1, sunsetMs - sunriseMs);
    celestialProgress = clamp((nowMs - sunriseMs) / daySpan, 0.03, 0.97);
  } else {
    // Nighttime progress from sunset to next sunrise (approx 12h fallback if edge date)
    const dayMs = 24 * 60 * 60 * 1000;
    if (nowMs > sunsetMs) {
      const nextSunrise = SunCalc.getTimes(
        new Date(nowMs + dayMs),
        latitude,
        tzLongitude,
      ).sunrise.getTime();
      const nightSpan = Math.max(1, nextSunrise - sunsetMs);
      celestialProgress = clamp((nowMs - sunsetMs) / nightSpan, 0.04, 0.96);
    } else {
      const prevSunset = SunCalc.getTimes(
        new Date(nowMs - dayMs),
        latitude,
        tzLongitude,
      ).sunset.getTime();
      const nightSpan = Math.max(1, sunriseMs - prevSunset);
      celestialProgress = clamp((nowMs - prevSunset) / nightSpan, 0.04, 0.96);
    }
  }

  const tone: ThemeTone =
    skyPhase === 'dusk' || skyPhase === 'night' ? 'dark' : 'light';

  return {
    skyPhase,
    tone,
    isSunActive: isDaytime,
    celestialProgress,
    solarAltitude: sunPos.altitude,
  };
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [mode, setModeState] = useState<ThemeMode>(readStoredMode);
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNow(new Date());
    }, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  const setMode = (nextMode: ThemeMode) => {
    setModeState(nextMode);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage errors
    }
  };

  const value = useMemo<ThemeContextValue>(() => {
    const solar = computeSolarState(now);

    if (mode === 'light') {
      return {
        mode,
        setMode,
        skyPhase: 'day',
        tone: 'light',
        palette: SKY_PALETTES.day,
        isSunActive: true,
        celestialProgress: 0.52,
        solarAltitude: 1.0,
        now,
      };
    }

    if (mode === 'dark') {
      return {
        mode,
        setMode,
        skyPhase: 'night',
        tone: 'dark',
        palette: SKY_PALETTES.night,
        isSunActive: false,
        celestialProgress: 0.52,
        solarAltitude: -0.8,
        now,
      };
    }

    return {
      mode,
      setMode,
      skyPhase: solar.skyPhase,
      tone: solar.tone,
      palette: SKY_PALETTES[solar.skyPhase],
      isSunActive: solar.isSunActive,
      celestialProgress: solar.celestialProgress,
      solarAltitude: solar.solarAltitude,
      now,
    };
  }, [mode, now]);

  useEffect(() => {
    document.documentElement.dataset.themeTone = value.tone;
    document.documentElement.dataset.skyPhase = value.skyPhase;
  }, [value.tone, value.skyPhase]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export function useTimeTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTimeTheme must be used inside ThemeProvider');
  }
  return ctx;
}
