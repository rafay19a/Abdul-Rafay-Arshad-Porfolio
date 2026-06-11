import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

type CursorVariant = 'default' | 'link' | 'view';

const CURSOR_SIZE: Record<CursorVariant, number> = {
  default: 10,
  link: 28,
  view: 92,
};

export const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [pressed, setPressed] = useState(false);

  const mouseX = useSpring(-100, { stiffness: 560, damping: 42, mass: 0.25 });
  const mouseY = useSpring(-100, { stiffness: 560, damping: 42, mass: 0.25 });

  useEffect(() => {
    // Pointer-accurate, hover-capable devices only; reduced motion falls back
    // to the native cursor entirely.
    const query = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const syncEnabled = () => setEnabled(query.matches);
    syncEnabled();
    query.addEventListener('change', syncEnabled);
    return () => query.removeEventListener('change', syncEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add('has-custom-cursor');

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[data-cursor="view"]')) {
        setVariant('view');
      } else if (target.closest('a, button, [role="button"]')) {
        setVariant('link');
      } else {
        setVariant('default');
      }
    };

    const handleMouseDown = () => setPressed(true);
    const handleMouseUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.documentElement.addEventListener('mouseleave', handleLeave);
    document.documentElement.addEventListener('mouseenter', handleEnter);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
      document.documentElement.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isView = variant === 'view';
  const size = CURSOR_SIZE[variant];

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{ x: mouseX, y: mouseY }}
      aria-hidden="true"
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2"
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      >
        <motion.div
          className={`cursor-circle ${isView ? 'is-view' : ''}`}
          animate={{
            width: size,
            height: size,
            scale: pressed ? 0.9 : 1,
            backgroundColor: isView ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 1)',
          }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span
            className="cursor-label"
            animate={{
              opacity: isView ? 1 : 0,
              scale: isView ? 1 : 0.4,
            }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            View
          </motion.span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
