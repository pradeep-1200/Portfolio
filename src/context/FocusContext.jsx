import { useState } from 'react';
import { FocusContext } from './useFocus';

export function FocusProvider({ children }) {
  const [activeSkill, setActiveSkill] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <FocusContext.Provider
      value={{
        activeSkill,
        setActiveSkill,
        selectedProject,
        setSelectedProject,
        paletteOpen,
        setPaletteOpen,
      }}
    >
      {children}
    </FocusContext.Provider>
  );
}
