'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  animate?: boolean;
  className?: string;
  disabled?: boolean;
  children?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  id?: string;
  name?: string;
  form?: string;
  'aria-label'?: string;
  title?: string;
  tabIndex?: number;
  style?: React.CSSProperties;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  animate = true,
  className = '',
  disabled,
  type = 'button',
  onClick,
  id,
  name,
  form,
  title,
  tabIndex,
  style,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const baseStyle =
    'inline-flex items-center justify-center font-semibold rounded-[1.15rem] transition-all focus:outline-none focus:ring-2 focus:ring-chemgreen-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-chemgreen-500 to-chemgreen-600 hover:from-chemgreen-600 hover:to-chemgreen-700 text-white shadow-lg shadow-chemgreen-500/15',
    secondary:
      'bg-navy-950 text-white hover:bg-navy-900 border border-navy-800 dark:bg-navy-900 dark:hover:bg-navy-800 dark:border-navy-700',
    outline:
      'border border-chemgreen-200 text-chemgreen-700 hover:bg-chemgreen-50 dark:border-chemgreen-500/30 dark:text-chemgreen-300 dark:hover:bg-chemgreen-950/40',
    ghost:
      'text-navy-700 hover:bg-navy-100/60 hover:text-navy-950 dark:text-navy-300 dark:hover:bg-navy-900/50 dark:hover:text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-600/10',
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-7 py-3 text-lg',
  };

  const classes = `${baseStyle} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const sharedProps = {
    id,
    name,
    form,
    title,
    tabIndex,
    style,
    'aria-label': ariaLabel,
    className: classes,
    disabled: disabled || isLoading,
    type,
    onClick,
  };

  const buttonContent = (
    <>
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </>
  );

  if (!animate) {
    return (
      <button {...sharedProps}>
        {buttonContent}
      </button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      id={id}
      name={name}
      form={form}
      title={title}
      tabIndex={tabIndex}
      style={style}
      aria-label={ariaLabel}
      className={classes}
      disabled={disabled || isLoading}
      type={type}
      onClick={onClick}
    >
      {buttonContent}
    </motion.button>
  );
}

export default Button;
