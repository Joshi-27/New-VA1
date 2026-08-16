'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import styles from './WeddingLab.module.css';

type PresetGrade = 'tuscan' | 'portra' | 'nordic' | 'monochrome';

interface PresetOption {
  id: PresetGrade;
  name: string;
  className: string;
  description: string;
}

const presets: PresetOption[] = [
  {
    id: 'tuscan',
    name: '01 Tuscan Sunset Glow',
    className: styles.gradeTuscanGold,
    description: 'Golden hour skin tone warmth with softened highlight roll-off and desaturated botanical greens.'
  },
  {
    id: 'portra',
    name: '02 Medium Format Portra',
    className: styles.gradePortraFilm,
    description: 'Emulation of Kodak Portra 400 film with creamy pastel highlights, subtle grain, and organic skin rendering.'
  },
  {
    id: 'nordic',
    name: '03 Nordic Editorial Mood',
    className: styles.gradeNordicMoody,
    description: 'Cool cinematic undertones, deep velvety shadows, and high-contrast editorial mood for mountain & coastal weddings.'
  },
  {
    id: 'monochrome',
    name: '04 Fine Art Silver Gelatin',
    className: styles.gradeMonochromeNoir,
    description: 'Rich dynamic monochrome with deep black levels, glowing highlights, and timeless emotional intensity.'
  }
];

export function WeddingLab() {
  const [activeGrade, setActiveGrade] = useState<PresetGrade>('tuscan');

  const currentPreset = presets.find((p) => p.id === activeGrade) || presets[0];

  return (
    <div className={styles.labContainer}>
      <div className={styles.presetSelector} role="tablist" aria-label="Wedding Color Grade Presets">
        {presets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            role="tab"
            aria-selected={activeGrade === preset.id}
            className={`${styles.presetBtn} ${activeGrade === preset.id ? styles.activePreset : ''}`}
            onClick={() => setActiveGrade(preset.id)}
          >
            {preset.name}
          </button>
        ))}
      </div>

      <div className={styles.previewFrame}>
        <Image
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80"
          alt="Editorial wedding couple in golden evening light"
          fill
          sizes="(max-width: 768px) 100vw, 1200px"
          className={`${styles.previewImage} ${currentPreset.className}`}
          priority={false}
        />

        <div className={styles.gradeInfoOverlay}>
          <div className={styles.gradeTitle}>{currentPreset.name}</div>
          <div className={styles.gradeDesc}>{currentPreset.description}</div>
        </div>
      </div>
    </div>
  );
}
