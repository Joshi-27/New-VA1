'use client';

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { VideoReel } from '../interaction/VideoReel';
import styles from './Hero.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !heroRef.current || !headlineRef.current || !mediaRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      // Parallax scroll effect for headline and hero media
      gsap.to(headlineRef.current, {
        y: -40,
        opacity: 0.85,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });

      gsap.to(mediaRef.current, {
        scale: 1.04,
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className={styles.hero} id="hero">
      <div className={styles.ambientBackdrop} />

      <Container>
        <div className={styles.heroContent}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.eyebrow}
          >
            <span className={styles.pulseBeacon} />
            <span>Creative Production & Digital Growth Agency</span>
          </motion.div>

          <motion.h1
            ref={headlineRef}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className={styles.headline}
          >
            We sculpt <span className={styles.headlineHighlight}>visual stories</span>, cinematic craft &amp; explosive digital growth.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className={styles.supportingText}
          >
            At the intersection of obsessive post-production darkroom craft, viral narrative pacing, and technical SEO architecture, we turn ambitious brands into unforgettable category leaders.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className={styles.ctaGroup}
          >
            <Button
              href="/work"
              variant="wheat"
              size="lg"
              showArrow
              magnetic
              analyticsLabel="hero_explore_work"
            >
              Explore Our Work
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="lg"
              analyticsLabel="hero_contact"
            >
              Initiate Project
            </Button>
          </motion.div>

          <div className={styles.scrollIndicator}>
            <div className={styles.scrollLine} />
            <ArrowDown size={14} />
            <span>Scroll For Narrative</span>
          </div>
        </div>

        {/* Hero Interactive Media Reel */}
        <div ref={mediaRef} className={styles.heroMediaContainer}>
          <VideoReel
            src="https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-video-editor-working-on-a-computer-43407-large.mp4"
            poster="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=80"
            title="Vanguard Agency Showreel • 2025"
            aspectRatio="16/9"
          />
        </div>
      </Container>
    </section>
  );
}
