"use client";

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    
    const baseStyles = 'inline-flex items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:opacity-50 disabled:pointer-events-none';
    
    const variants = {
      primary: 'bg-[linear-gradient(135deg,var(--soft-gold),var(--primary))] text-[var(--primary-foreground)] shadow-[var(--shadow-glow)] hover:brightness-110',
      secondary: 'bg-[var(--surface-muted)] text-[var(--foreground)] border border-[var(--border)] hover:bg-[var(--royal-purple)]',
      outline: 'border border-[var(--border)] text-[var(--foreground)] bg-white/5 hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)]',
      ghost: 'text-[var(--foreground)] hover:bg-white/10 hover:text-[var(--primary)]',
      whatsapp: 'bg-[linear-gradient(135deg,#1f7a4d,#145f42)] text-white border border-[#6fd6a5]/30 hover:brightness-110 shadow-sm',
    };

    const sizes = {
      sm: 'h-9 px-3',
      md: 'h-10 py-2 px-4',
      lg: 'h-11 px-8 text-base',
      icon: 'h-10 w-10',
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
