'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { processStepsData } from '@/lib/cms/process';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import styles from './ProcessSection.module.css';

export function ProcessSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = processStepsData[activeStepIndex];

  return (
    <section className={styles.processWrapper} id="process">
      <Container>
        <SectionHeading
          number="04"
          badge="End-to-End Methodology"
          badgeVariant="deepForest"
          title="The Six-Stage Production Engine"
          subtitle="From initial signal discovery to compounding post-launch growth, our iterative framework guarantees predictable execution and uncompromising creative fidelity."
        />

        {/* Step Tabs Navigation */}
        <div className={styles.stepNav} role="tablist" aria-label="Process Step Stages">
          {processStepsData.map((step, idx) => (
            <button
              key={step.number}
              type="button"
              role="tab"
              aria-selected={activeStepIndex === idx}
              className={`${styles.stepBtn} ${activeStepIndex === idx ? styles.activeStep : ''}`}
              onClick={() => setActiveStepIndex(idx)}
            >
              <span className={styles.stepNumber}>{step.number}</span>
              <span className={styles.stepLabel}>{step.title.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Active Stage Display with Motion Transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.number}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className={styles.activeDisplay}
          >
            <div>
              <div className={styles.displayNumber}>{currentStep.number}</div>
              <h3 className={styles.displayTitle}>{currentStep.title}</h3>
              <p className={styles.displayDesc}>{currentStep.description}</p>
            </div>

            <div className={styles.deliverableCard}>
              <div className={styles.deliverableLabel}>Primary Stage Deliverable</div>
              <div className={styles.deliverableText}>{currentStep.deliverable}</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
