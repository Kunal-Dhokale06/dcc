'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'glass' | 'green-glow' | 'interactive';
  hoverEffect?: boolean;
  delay?: number;
}

export function Card({
  children,
  className = '',
  variant = 'default',
  hoverEffect = false,
  delay = 0,
}: CardProps) {
  const getStyles = () => {
    switch (variant) {
      case 'glass':
        return 'glass-card-light dark:glass-card-dark shadow-lg shadow-navy-900/5';
      case 'green-glow':
        return 'bg-white dark:bg-navy-950 border border-chemgreen-500/20 shadow-md shadow-chemgreen-500/5 hover:border-chemgreen-500/40';
      case 'interactive':
        return 'bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-sm hover:shadow-md hover:border-chemgreen-500/30';
      default:
        return 'bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 shadow-sm';
    }
  };

  const interactiveProps = hoverEffect
    ? {
        whileHover: { y: -6, transition: { duration: 0.2 } },
      }
    : {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}
      {...interactiveProps}
      className={`rounded-2xl p-6 ${getStyles()} ${className}`}
    >
      {children}
    </motion.div>
  );
}
