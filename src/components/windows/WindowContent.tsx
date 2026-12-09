import React from 'react';
import type { AppId } from '../../types/os';
import { AboutWindow } from './AboutWindow';
import { ContactWindow } from './ContactWindow';
import { ExperienceWindow } from './ExperienceWindow';
import { ProjectsWindow } from './ProjectsWindow';
import { TechStackWindow } from './TechStackWindow';

export const WindowContent: React.FC<{ appId: AppId }> = ({ appId }) => {
  switch (appId) {
    case 'about':
      return <AboutWindow />;
    case 'projects':
      return <ProjectsWindow />;
    case 'tech-stack':
      return <TechStackWindow />;
    case 'experience':
      return <ExperienceWindow />;
    case 'contact':
      return <ContactWindow />;
  }
};
