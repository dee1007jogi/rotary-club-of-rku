import React from 'react';
import { motion } from 'motion/react';

interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
}

export default function RevealSection({
  children,
  className = '',
  delay = 0,
  duration = 0.6,
  once = true
}: RevealSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once, margin: '-5% 0px -5% 0px' }}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98] // Customized modern ease-out curve
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
