'use client';

import { motion, useTransform, useSpring } from 'framer-motion';
import { ReactNode } from 'react';
import { useMousePosition } from '@/hooks/useMousePosition';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCard({ children, className }: TiltCardProps) {
  const { ref, x, y, handleMouse } = useMousePosition();
  const rotateX = useSpring(useTransform(y, [0, 1], [4, -4]), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-4, 4]), { stiffness: 200, damping: 30 });
  const glowX = useTransform(x, [0, 1], [0, 100]);
  const glowY = useTransform(y, [0, 1], [0, 100]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0.5); y.set(0.5); }}
      style={{ rotateX, rotateY, perspective: 1000 }}
      className={className}
    >
      <motion.div
        className="absolute -inset-[1px] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${glowX}% ${glowY}%, rgba(220,38,38,0.12), transparent 40%)`,
        }}
      />
      {children}
    </motion.div>
  );
}
