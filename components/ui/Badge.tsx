import React from 'react';
import styles from './Badge.module.css';

export type BadgeVariant = 'forest' | 'deepForest' | 'wheat' | 'cherry' | 'outline';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  icon?: React.ReactNode;
}

export function Badge({
  children,
  variant = 'forest',
  className = '',
  icon
}: BadgeProps) {
  const variantClass = 
    variant === 'deepForest' ? styles.variantDeepForest :
    variant === 'wheat' ? styles.variantWheat :
    variant === 'cherry' ? styles.variantCherry :
    variant === 'outline' ? styles.variantOutline : styles.variantForest;

  return (
    <span className={`${styles.badge} ${variantClass} ${className}`}>
      {icon && <span>{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
