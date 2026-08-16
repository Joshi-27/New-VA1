'use client';

import React, { useEffect, useState, useRef } from 'react';
import styles from './CustomCursor.module.css';

export type CursorState = 'default' | 'button' | 'project' | 'drag';

export function CustomCursor() {
  const [cursorState, setCursorState] = useState<CursorState>('default');
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    // Detect touch device
    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReducedMotion) {
      setIsTouchDevice(true);
      return;
    }
    setIsTouchDevice(false);

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        const cursorType = cursorTarget.getAttribute('data-cursor') as CursorState;
        const customText = cursorTarget.getAttribute('data-cursor-text');
        setCursorState(cursorType || 'button');
        setCursorLabel(customText || (cursorType === 'project' ? 'VIEW PROJECT' : cursorType === 'drag' ? 'DRAG' : ''));
        return;
      }

      // Check standard interactive elements
      const isInteractive = target.closest('button, a, input, select, textarea, [role="button"]');
      if (isInteractive) {
        setCursorState('button');
        setCursorLabel('');
      } else {
        setCursorState('default');
        setCursorLabel('');
      }
    };

    // Smooth Lerp loop for outer ring
    const render = () => {
      const ease = 0.18;
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * ease;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * ease;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId.current = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleElementHover, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    rafId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleElementHover);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [isVisible]);

  if (isTouchDevice) return null;

  const stateClass = 
    cursorState === 'button' ? styles.hoverButton :
    cursorState === 'project' ? styles.hoverProject :
    cursorState === 'drag' ? styles.hoverDrag : '';

  return (
    <div className={styles.cursorContainer} aria-hidden="true">
      <div 
        ref={dotRef} 
        className={`${styles.cursorDot} ${!isVisible ? styles.hidden : ''}`} 
      />
      <div 
        ref={ringRef} 
        className={`${styles.cursorRing} ${stateClass} ${!isVisible ? styles.hidden : ''}`}
      >
        <span className={styles.cursorLabel}>{cursorLabel}</span>
      </div>
    </div>
  );
}
