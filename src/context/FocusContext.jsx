import { useState } from 'react';
import { FocusContext } from './useFocus';

export function FocusProvider({ children }) {
  const [activeSkill, setActiveSkill] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [introDone, setIntroDone] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );

  return (
    <FocusContext.Provider
      value={{
        activeSkill,
        setActiveSkill,
        selectedProject,
        setSelectedProject,
        paletteOpen,
        setPaletteOpen,
        introDone,
        setIntroDone,
      }}
    >
      {children}
    </FocusContext.Provider>
  );
}
