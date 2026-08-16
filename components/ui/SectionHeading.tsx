import React from 'react';
import { Badge, BadgeVariant } from './Badge';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  number?: string;
  badge?: string;
  badgeVariant?: BadgeVariant;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  number,
  badge,
  badgeVariant = 'forest',
  title,
  subtitle,
  align = 'left',
  className = ''
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? styles.alignCenter : styles.alignLeft;

  return (
    <div className={`${styles.wrapper} ${alignClass} ${className}`}>
      {(badge || number) && (
        <div className={styles.eyebrowContainer}>
          {number && <span className={styles.numberBadge}>{number}</span>}
          {badge && <Badge variant={badgeVariant}>{badge}</Badge>}
        </div>
      )}
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}
