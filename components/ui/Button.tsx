'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './Button.module.css';
import { trackEvent } from '@/lib/analytics';

export type ButtonVariant = 'primary' | 'secondary' | 'wheat' | 'cherry' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  className?: string;
  magnetic?: boolean;
  analyticsLabel?: string;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  style?: React.CSSProperties;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  showArrow = false,
  className = '',
  magnetic = false,
  analyticsLabel,
  href,
  target,
  rel,
  type = 'button',
  disabled = false,
  onClick,
  style
}: ButtonProps) {
  const btnRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!magnetic || !btnRef.current) return;
    if (typeof window !== 'undefined') {
      if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    }

    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);

    btnRef.current.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  };

  const handleMouseLeave = () => {
    if (!magnetic || !btnRef.current) return;
    btnRef.current.style.transform = 'translate(0px, 0px)';
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (analyticsLabel) {
      trackEvent('cta_click', { label: analyticsLabel, href: href || 'button' });
    }
    if (onClick) {
      onClick(e);
    }
  };

  const variantClass = 
    variant === 'secondary' ? styles.variantSecondary :
    variant === 'wheat' ? styles.variantWheat :
    variant === 'cherry' ? styles.variantCherry :
    variant === 'outline' ? styles.variantOutline :
    variant === 'ghost' ? styles.variantGhost : styles.variantPrimary;

  const sizeClass = 
    size === 'sm' ? styles.sizeSm :
    size === 'lg' ? styles.sizeLg : styles.sizeMd;

  const classes = `${styles.button} ${variantClass} ${sizeClass} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        ref={btnRef as React.Ref<HTMLAnchorElement>}
        className={classes}
        target={target}
        rel={rel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        style={style}
        data-cursor="button"
      >
        <span>{children}</span>
        {showArrow && (
          <span className={styles.icon}>
            <ArrowRight size={size === 'sm' ? 14 : size === 'lg' ? 18 : 16} />
          </span>
        )}
      </Link>
    );
  }

  return (
    <button
      ref={btnRef as React.Ref<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      className={classes}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={style}
      data-cursor="button"
    >
      <span>{children}</span>
      {showArrow && (
        <span className={styles.icon}>
          <ArrowRight size={size === 'sm' ? 14 : size === 'lg' ? 18 : 16} />
        </span>
      )}
    </button>
  );
}
