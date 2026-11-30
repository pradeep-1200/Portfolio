import { useEffect, useState } from 'react';
import { FocusContext } from './useFocus';

// ?motion=off (or ?motion=gentle) starts with animations switched off, for testing.
const PARAM =
  typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search).get('motion')
    : null;

export function FocusProvider({ children }) {
  const [activeSkill, setActiveSkill] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  // Animations are ALWAYS on by default, whatever the OS setting says.
  const [motionEnabled, setMotionEnabled] = useState(PARAM !== 'off' && PARAM !== 'gentle');
  // Tech names highlighted in the hero StackGraph (set by hovering "Now building" rows)
  const [graphHighlight, setGraphHighlight] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? 'on' : 'off';
  }, [motionEnabled]);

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
        motionEnabled,
        setMotionEnabled,
        graphHighlight,
        setGraphHighlight,
      }}
    >
      {children}
    </FocusContext.Provider>
  );
}
