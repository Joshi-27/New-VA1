'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MoveRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Project } from '@/lib/cms/types';
import styles from './HorizontalShowcase.module.css';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface HorizontalShowcaseProps {
  projects: Project[];
}

export function HorizontalShowcase({ projects }: HorizontalShowcaseProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run horizontal pinning on desktop screens > 992px and when not reduced motion
    const isMobile = window.innerWidth <= 992;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isMobile || prefersReducedMotion || !sectionRef.current || !trackRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const totalScroll = track.scrollWidth - window.innerWidth + 100;

      gsap.to(track, {
        x: () => -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => `+=${totalScroll}`,
          invalidateOnRefresh: true
        }
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className={styles.pinnedSection}
      id="featured-work"
    >
      <Container>
        <div className={styles.introRow}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.12em', color: 'var(--color-wheat)', textTransform: 'uppercase' }}>
                03 / Featured Work
              </span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', letterSpacing: 'var(--tracking-tight)' }}>
              Selected Masterpieces
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div className={styles.scrollHint}>
              <MoveRight size={18} />
              <span>Scroll to Explore</span>
            </div>
            <Button href="/work" variant="wheat" size="sm" showArrow>
              View Full Archive
            </Button>
          </div>
        </div>
      </Container>

      <div className={styles.horizontalTrackWrapper}>
        <div ref={trackRef} className={styles.horizontalTrack}>
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className={styles.projectCard}
              data-cursor="project"
              data-cursor-text="VIEW"
            >
              <div className={styles.cardMedia}>
                <Image
                  src={project.thumbnail.src}
                  alt={project.thumbnail.alt || project.title}
                  fill
                  sizes="(max-width: 768px) 90vw, 560px"
                  priority={false}
                />
              </div>
              <div className={styles.cardBody}>
                <span className={styles.categoryTag}>{project.category} • {project.year}</span>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardTagline}>{project.tagline}</p>
                <div style={{ marginTop: 'auto', paddingTop: '16px', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-wheat)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase' }}>
                  <span>Inspect Case Study</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
