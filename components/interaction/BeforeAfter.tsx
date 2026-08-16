'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './BeforeAfter.module.css';
import { BeforeAfterPair } from '@/lib/cms/types';

interface BeforeAfterProps {
  data: BeforeAfterPair;
  className?: string;
  initialSliderPosition?: number;
}

export function BeforeAfter({
  data,
  className = '',
  initialSliderPosition = 50
}: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(initialSliderPosition);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handlePointerDown = () => {
    setIsDragging(true);
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, handleMove]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(100, prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSliderPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSliderPosition(100);
    }
  };

  return (
    <div className={className}>
      <div 
        ref={containerRef}
        className={styles.container}
        onPointerDown={(e) => {
          handlePointerDown();
          handleMove(e.clientX);
        }}
        data-cursor="drag"
        data-cursor-text="DRAG"
      >
        {/* AFTER Layer (Bottom) */}
        <div className={styles.afterLayer}>
          <Image
            src={data.after.src}
            alt={data.after.alt || 'After post-production edit'}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            priority={false}
          />
          <div className={`${styles.labelBadge} ${styles.labelAfter}`}>
            {data.labelAfter || 'AFTER / MASTER'}
          </div>
        </div>

        {/* BEFORE Layer (Top Clipped) */}
        <div 
          className={styles.beforeLayer}
          style={{ width: `${sliderPosition}%` }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, width: containerRef.current?.offsetWidth || '100%', height: '100%' }}>
            <Image
              src={data.before.src}
              alt={data.before.alt || 'Before unedited raw source'}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
              priority={false}
            />
          </div>
          <div className={`${styles.labelBadge} ${styles.labelBefore}`}>
            {data.labelBefore || 'BEFORE / RAW'}
          </div>
        </div>

        {/* Dividing Handle */}
        <div 
          className={styles.dividerLine}
          style={{ left: `${sliderPosition}%` }}
        >
          <button
            type="button"
            className={styles.handleButton}
            onKeyDown={handleKeyDown}
            role="slider"
            aria-label="Image comparison slider"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(sliderPosition)}
            tabIndex={0}
          >
            <ChevronLeft size={16} />
            <ChevronRight size={16} />
          </button>
        </div>

        <div className={styles.percentageIndicator}>
          {Math.round(sliderPosition)}% SPLIT
        </div>
      </div>

      {data.caption && (
        <p className={styles.caption}>{data.caption}</p>
      )}
    </div>
  );
}
