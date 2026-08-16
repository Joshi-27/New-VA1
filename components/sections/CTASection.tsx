'use client';

import React from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import styles from './CTASection.module.css';

export function CTASection() {
  return (
    <section className={styles.ctaWrapper}>
      <Container>
        <div className={styles.inner}>
          <div className={styles.eyebrow}>
            Ready To Accelerate?
          </div>

          <h2 className={styles.headline}>
            Let&apos;s Engineer Your Brand&apos;s Defining Creative Moment.
          </h2>

          <p className={styles.subtext}>
            Whether commissioning cinema-grade commercial editing, full-gallery wedding retouching, or an enterprise search growth engine—we are ready.
          </p>

          <div className={styles.btnRow}>
            <Button
              href="/contact"
              variant="secondary"
              size="lg"
              showArrow
              magnetic
              analyticsLabel="final_cta_contact"
            >
              Start Your Project Brief
            </Button>
            <Button
              href="/services"
              variant="outline"
              size="lg"
              analyticsLabel="final_cta_services"
            >
              Explore Capabilities
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
