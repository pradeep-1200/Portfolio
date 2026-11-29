import { useCallback } from 'react';

export default function SpotlightCard({
  as: Component = 'div',
  className = '',
  style,
  children,
  onMouseMove,
  ...rest
}) {
  const handleMouseMove = useCallback(
    (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
      if (onMouseMove) onMouseMove(e);
    },
    [onMouseMove]
  );

  return (
    <Component
      className={`glass-card spot ${className}`.trim()}
      style={style}
      onMouseMove={handleMouseMove}
      {...rest}
    >
      {children}
    </Component>
  );
}
