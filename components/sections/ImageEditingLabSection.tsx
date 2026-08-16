'use client';

import React, { useState } from 'react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { BeforeAfter } from '../interaction/BeforeAfter';
import { Button } from '../ui/Button';
import { BeforeAfterPair } from '@/lib/cms/types';

const demoComparisons: { id: string; title: string; subtitle: string; pair: BeforeAfterPair }[] = [
  {
    id: 'horology',
    title: 'Luxury Horology Retouching',
    subtitle: '100% zoom scratch eradication, crystal reflection clearing, and hand-sculpted gold bevels.',
    pair: {
      before: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80',
        alt: 'Raw luxury timepiece with dust and polarizer reflections'
      },
      after: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
        alt: 'Cleaned master timepiece with crystal clarity and brushed gold bevels'
      },
      labelBefore: 'Raw Studio Capture',
      labelAfter: 'Master Retouch',
      caption: 'Drag handle horizontally or use arrow keys to inspect pixel-level frequency separation.'
    }
  },
  {
    id: 'cinema',
    title: 'Cinema Grade & S-Log3 Transform',
    subtitle: 'ACES color science transformation from flat sensor capture to high-contrast cinematic realism.',
    pair: {
      before: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
        alt: 'Flat sensor log profile'
      },
      after: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80',
        alt: 'Final cinema color grade'
      },
      labelBefore: 'Raw S-Log3 Capture',
      labelAfter: 'Final Film Grade',
      caption: 'Observe the subtle highlight rolloff on metallic curves and atmospheric mist density.'
    }
  },
  {
    id: 'wedding',
    title: 'Editorial Wedding Color Science',
    subtitle: 'Tuscan golden hour harmonization, delicate skin tone recovery, and foliage desaturation.',
    pair: {
      before: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
        alt: 'Raw camera capture with harsh midday highlights'
      },
      after: {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
        alt: 'Graded editorial wedding frame with soft creamy highlights'
      },
      labelBefore: 'Raw RAW File',
      labelAfter: 'Vanguard Editorial Grade',
      caption: 'Notice how harsh neon foliage is brought into organic harmony while preserving bridal veil textures.'
    }
  }
];

export function ImageEditingLabSection() {
  const [activeTab, setActiveTab] = useState(0);
  const currentDemo = demoComparisons[activeTab];

  return (
    <section 
      style={{
        backgroundColor: 'var(--color-cream)',
        color: 'var(--color-text-primary)',
        padding: 'var(--space-24) 0',
        borderBottom: '1px solid var(--color-border)'
      }}
      id="editing-lab"
    >
      <Container>
        <SectionHeading
          number="03"
          badge="Interactive Darkroom"
          badgeVariant="forest"
          title="Pixel-Level Precision Post-Production"
          subtitle="Explore interactive comparisons showing how our non-destructive retouching and color grading elevate raw production files into iconic imagery."
        />

        {/* Tab Selector */}
        <div 
          style={{
            display: 'flex',
            gap: 'var(--space-3)',
            flexWrap: 'wrap',
            marginBottom: 'var(--space-8)'
          }}
          role="tablist"
          aria-label="Image comparison demos"
        >
          {demoComparisons.map((demo, idx) => (
            <button
              key={demo.id}
              type="button"
              role="tab"
              aria-selected={activeTab === idx}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-caption)',
                fontWeight: 700,
                letterSpacing: 'var(--tracking-wider)',
                textTransform: 'uppercase',
                padding: '10px 20px',
                borderRadius: 'var(--radius-pill)',
                border: activeTab === idx ? '1.5px solid var(--color-forest)' : '1.5px solid var(--color-border)',
                backgroundColor: activeTab === idx ? 'var(--color-forest)' : 'transparent',
                color: activeTab === idx ? 'var(--color-cream)' : 'var(--color-text-primary)',
                transition: 'all var(--transition-fast)',
                cursor: 'pointer'
              }}
              onClick={() => setActiveTab(idx)}
            >
              {demo.title}
            </button>
          ))}
        </div>

        {/* Before / After Active Display */}
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <BeforeAfter data={currentDemo.pair} />
        </div>

        <div style={{ marginTop: 'var(--space-8)', textAlign: 'center' }}>
          <Button href="/services/image-editing" variant="primary" size="md" showArrow>
            Explore All Image Editing Capabilities
          </Button>
        </div>
      </Container>
    </section>
  );
}
