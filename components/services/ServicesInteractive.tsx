'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from './ServicesInteractive.module.css';
import { servicesData } from '@/lib/cms/services';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { trackEvent } from '@/lib/analytics';

export function ServicesInteractive() {
  const [activeSlug, setActiveSlug] = useState<string | null>(servicesData[0].slug);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const currentActive = hoveredSlug || activeSlug;
  const activeService = servicesData.find((s) => s.slug === currentActive) || servicesData[0];

  const handleServiceClick = (slug: string) => {
    setActiveSlug((prev) => (prev === slug ? null : slug));
    trackEvent('service_view', { service: slug });
  };

  const getEnvClass = () => {
    if (!currentActive) return '';
    if (activeService.theme === 'cherry') return styles.envCherry;
    if (activeService.theme === 'wheat') return styles.envWheat;
    if (activeService.theme === 'forest') return styles.envForest;
    if (activeService.theme === 'deepForest') return styles.envDeepForest;
    return '';
  };

  return (
    <section 
      className={`${styles.sectionWrapper} ${getEnvClass()}`}
      id="services"
    >
      <Container>
        <SectionHeading
          number="02"
          badge="Capabilities & Services"
          badgeVariant="forest"
          title="Integrated Visual Production & Digital Growth"
          subtitle="Six unified creative disciplines engineered to transform raw brand signal into unforgettable visual identity and measurable commercial momentum."
        />

        <div className={styles.servicesList} role="list">
          {servicesData.map((service) => {
            const isSelected = currentActive === service.slug;
            const isDimmed = currentActive !== null && !isSelected;

            return (
              <div
                key={service.slug}
                role="listitem"
                tabIndex={0}
                className={`${styles.serviceItem} ${isDimmed ? styles.dimmed : ''}`}
                onMouseEnter={() => setHoveredSlug(service.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                onFocus={() => setActiveSlug(service.slug)}
                onClick={() => handleServiceClick(service.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleServiceClick(service.slug);
                  }
                }}
                aria-expanded={isSelected}
                data-cursor="button"
              >
                <div className={styles.serviceHeader}>
                  <span className={styles.serviceNumber}>{service.number}</span>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <span className={styles.arrowIcon}>
                    <ArrowUpRight size={28} />
                  </span>
                </div>

                {isSelected && (
                  <div className={styles.expandedDetails}>
                    <div>
                      <p className={styles.summaryText}>{service.summary}</p>
                      <div className={styles.tagsGrid}>
                        {service.capabilities.flatMap((c) => c.tags).slice(0, 8).map((tag, idx) => (
                          <span key={idx} className={styles.tagItem}>{tag}</span>
                        ))}
                      </div>

                      <div className={styles.actionRow}>
                        <Button
                          href={`/services/${service.slug}`}
                          variant={service.theme === 'cherry' ? 'cherry' : service.theme === 'wheat' ? 'wheat' : 'primary'}
                          size="md"
                          showArrow
                        >
                          Explore {service.shortTitle}
                        </Button>
                        <Link
                          href="/contact"
                          style={{
                            fontSize: '0.85rem',
                            fontWeight: 700,
                            fontFamily: 'var(--font-display)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            textDecoration: 'underline'
                          }}
                        >
                          Inquire for Project
                        </Link>
                      </div>
                    </div>

                    <div className={styles.mediaPreviewBox}>
                      <Image
                        src={service.heroMedia.src}
                        alt={service.heroMedia.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 600px"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
