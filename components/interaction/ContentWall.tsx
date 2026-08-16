import React from 'react';
import Image from 'next/image';
import styles from './ContentWall.module.css';
import { Play, Sparkles, TrendingUp } from 'lucide-react';

export function ContentWall() {
  return (
    <div className={styles.wallGrid}>
      {/* 9:16 Viral Reel Card */}
      <div className={`${styles.card} ${styles.col4}`}>
        <div className={`${styles.mediaContainer} ${styles.mediaReel}`}>
          <Image
            src="https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&w=800&q=80"
            alt="Dynamic creator recording 9:16 vertical video with studio lighting"
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            style={{ objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(18, 48, 31, 0.8)', padding: '6px 12px', borderRadius: 'var(--radius-pill)', color: 'var(--color-wheat)', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
            <Play size={12} fill="currentColor" /> 9:16 REEL
          </div>
        </div>
        <div className={styles.cardContent}>
          <div className={styles.cardTag}>Format: Viral Hook Series</div>
          <h3 className={styles.cardTitle}>3-Second Retention Architecture</h3>
          <p className={styles.cardDesc}>
            Dynamic pattern interrupts and kinetic type overlays engineered for TikTok and Reels algorithms.
          </p>
          <div className={styles.statBadge}>
            <TrendingUp size={12} /> [DEMO RESULT: 8.4M+ Combined Views]
          </div>
        </div>
      </div>

      {/* Campaign Script Breakdown */}
      <div className={`${styles.card} ${styles.col8}`}>
        <div className={styles.cardContent}>
          <div className={styles.cardTag}>Narrative Engineering & Scripts</div>
          <h3 className={styles.cardTitle}>The Behavioral Conversion Script Framework</h3>
          <p className={styles.cardDesc}>
            Every piece of brand content begins with structured psychology: Agitation → Revelation → Visual Proof → Frictionless CTA.
          </p>

          <div className={styles.scriptBox}>
            <div style={{ color: 'var(--color-wheat)', marginBottom: '6px', fontWeight: 'bold' }}>
              // SAMPLE SCRIPT FRAMEWORK (0:00 - 0:15)
            </div>
            <div>[0:00] HOOK: &quot;93% of founders make this single post-production mistake...&quot;</div>
            <div>[0:03] CUT: Fast 0.4s split-screen macro lens contrast comparison.</div>
            <div>[0:07] STORY ARC: Deconstructing the sensory pacing of high-converting visual ads.</div>
            <div>[0:12] CTA: Seamless kinetic arrow swipe to comment trigger keyword.</div>
          </div>
        </div>

        <div className={`${styles.mediaContainer} ${styles.mediaWide}`}>
          <Image
            src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80"
            alt="Multi-channel content production shoot"
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>

      {/* Multi-Slide Carousel Architecture */}
      <div className={`${styles.card} ${styles.col6}`}>
        <div className={`${styles.mediaContainer} ${styles.mediaSquare}`}>
          <Image
            src="https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80"
            alt="Multi-slide informational editorial carousel"
            fill
            sizes="(max-width: 768px) 100vw, 600px"
            style={{ objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', bottom: 16, left: 16, background: 'rgba(18, 48, 31, 0.85)', padding: '6px 14px', borderRadius: 'var(--radius-pill)', color: 'var(--color-wheat)', fontSize: '0.75rem', fontWeight: 700 }}>
            SLIDE 01 / 08 • HIGH-RETENTION CAROUSEL
          </div>
        </div>
        <div className={styles.cardContent}>
          <div className={styles.cardTag}>Format: Thought Leadership Carousels</div>
          <h3 className={styles.cardTitle}>Saves & Shares Optimization</h3>
          <p className={styles.cardDesc}>
            High-density educational carousels with bespoke typography and layout systems tailored for LinkedIn & Instagram save spikes.
          </p>
        </div>
      </div>

      {/* Production Sprint Batching */}
      <div className={`${styles.card} ${styles.col6}`}>
        <div className={`${styles.mediaContainer} ${styles.mediaSquare}`}>
          <Image
            src="https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80"
            alt="Studio camera setup capturing creative asset batch"
            fill
            sizes="(max-width: 768px) 100vw, 600px"
            style={{ objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', bottom: 16, left: 16, background: 'rgba(220, 92, 53, 0.9)', padding: '6px 14px', borderRadius: 'var(--radius-pill)', color: 'var(--color-cream)', fontSize: '0.75rem', fontWeight: 700 }}>
            BATCH SPRINT • 60+ ASSETS IN 1 DAY
          </div>
        </div>
        <div className={styles.cardContent}>
          <div className={styles.cardTag}>Production: Studio Batch Sprints</div>
          <h3 className={styles.cardTitle}>High-Yield Content Engine</h3>
          <p className={styles.cardDesc}>
            One concentrated studio production day yields 60+ finished multi-format assets, ensuring 90 days of continuous platform presence.
          </p>
        </div>
      </div>
    </div>
  );
}
