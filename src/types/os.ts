export type AppId =
  | 'about'
  | 'projects'
  | 'tech-stack'
  | 'experience'
  | 'contact';

export interface OSAppDefinition {
  id: AppId;
  title: string;
  shortTitle: string;
  subtitle: string;
  defaultSize: {
    width: number;
    height: number;
  };
}

export interface WindowInstanceState {
  id: AppId;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export const TASKBAR_HEIGHT = 56;

export const OS_APPS: OSAppDefinition[] = [
  {
    id: 'about',
    title: 'About Me',
    shortTitle: 'About',
    subtitle: 'Bio, education & developer journey',
    defaultSize: { width: 640, height: 520 },
  },
  {
    id: 'projects',
    title: 'Projects',
    shortTitle: 'Projects',
    subtitle: '8 featured builds & live previews',
    defaultSize: { width: 780, height: 560 },
  },
  {
    id: 'tech-stack',
    title: 'Tech Stack',
    shortTitle: 'Tech Stack',
    subtitle: 'Languages, frameworks, cloud & AI',
    defaultSize: { width: 680, height: 520 },
  },
  {
    id: 'experience',
    title: 'Work Experience',
    shortTitle: 'Experience',
    subtitle: 'Metrobank, DENR, UBX & internships',
    defaultSize: { width: 720, height: 560 },
  },
  {
    id: 'contact',
    title: 'Contact',
    shortTitle: 'Contact',
    subtitle: 'Email, phone, location & socials',
    defaultSize: { width: 540, height: 480 },
  },
];

export const OS_APPS_MAP: Record<AppId, OSAppDefinition> = OS_APPS.reduce(
  (acc, app) => {
    acc[app.id] = app;
    return acc;
  },
  {} as Record<AppId, OSAppDefinition>,
);
