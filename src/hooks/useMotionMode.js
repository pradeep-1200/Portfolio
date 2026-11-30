import { useFocus } from '../context/useFocus';

/**
 * 'full'   = transforms, masks, curtain, canvas, scroll effects (DEFAULT, ignores the OS setting)
 * 'gentle' = opacity-only fades, no canvas motion (only when the visitor switches animations off
 *            from the ⌘K palette, or opens the site with ?motion=off)
 */
export function useMotionMode() {
  const { motionEnabled } = useFocus();
  return motionEnabled ? 'full' : 'gentle';
}

export default useMotionMode;
