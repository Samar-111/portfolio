'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'pop' | 'none';
  distance?: number;
  blur?: boolean;
}

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 40,
  blur = true,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { y: distance, x: 0, scale: 0.96 };
      case 'down':
        return { y: -distance, x: 0, scale: 0.96 };
      case 'left':
        return { x: distance, y: 0, scale: 0.96 };
      case 'right':
        return { x: -distance, y: 0, scale: 0.96 };
      case 'pop':
        return { scale: 0.9, y: 20 };
      default:
        return { x: 0, y: 0, scale: 1 };
    }
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...getInitialPosition(),
        ...(blur ? { filter: 'blur(8px)' } : {}),
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        ...(blur ? { filter: 'blur(0px)' } : {}),
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1], // Smooth custom cubic-bezier
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
