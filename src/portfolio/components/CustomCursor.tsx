import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const ACCENT = '91, 140, 255'; // electric blue (matches --accent dark theme)

export const CustomCursor = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // Dot tracks tightly; ring lags slightly for a trailing effect.
  const dotX = useSpring(0, { stiffness: 900, damping: 45, mass: 0.2 });
  const dotY = useSpring(0, { stiffness: 900, damping: 45, mass: 0.2 });
  const ringX = useSpring(0, { stiffness: 220, damping: 28, mass: 0.6 });
  const ringY = useSpring(0, { stiffness: 220, damping: 28, mass: 0.6 });

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [dotX, dotY, ringX, ringY]);

  if (isMobile) return null;

  return (
    <>
      {/* Trailing ring with blue glow */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          animate={{
            width: isHovering ? 56 : 34,
            height: isHovering ? 56 : 34,
            borderColor: `rgba(${ACCENT}, ${isHovering ? 0.9 : 0.55})`,
            backgroundColor: `rgba(${ACCENT}, ${isHovering ? 0.12 : 0})`,
            boxShadow: `0 0 ${isHovering ? 28 : 16}px rgba(${ACCENT}, ${isHovering ? 0.6 : 0.35})`,
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-full border-[1.5px]"
        />
      </motion.div>

      {/* Snappy solid dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          animate={{ scale: isHovering ? 0.4 : 1 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: `rgb(${ACCENT})`, boxShadow: `0 0 10px rgba(${ACCENT}, 0.8)` }}
        />
      </motion.div>
    </>
  );
};
