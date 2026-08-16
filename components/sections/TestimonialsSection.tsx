'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonialsData } from '@/lib/cms/testimonials';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import styles from './TestimonialsSection.module.css';

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const current = testimonialsData[currentIndex];

  return (
    <section className={styles.section} id="testimonials">
      <Container>
        <div className={styles.topRow}>
          <SectionHeading
            number="05"
            badge="Partner Proof"
            badgeVariant="forest"
            title="What Category Leaders Say"
            subtitle="Real collaborative experiences from creative directors, founders, and growth executives."
            className="mb-0"
          />

          <div className={styles.controls} aria-label="Testimonial navigation controls">
            <button
              type="button"
              className={styles.arrowBtn}
              onClick={handlePrev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              className={styles.arrowBtn}
              onClick={handleNext}
              aria-label="Next testimonial"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35 }}
            className={styles.card}
          >
            <div style={{ color: 'var(--color-cherry)' }}>
              <Quote size={40} />
            </div>

            <p className={styles.quoteText}>
              &ldquo;{current.quote}&rdquo;
            </p>

            <div className={styles.authorRow}>
              {current.avatar && (
                <Image
                  src={current.avatar}
                  alt={current.name}
                  width={56}
                  height={56}
                  className={styles.avatar}
                />
              )}
              <div>
                <div className={styles.authorName}>{current.name}</div>
                <div className={styles.authorRole}>{current.role} • {current.company}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
