'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './MobileMenu.module.css';
import { agencyConfig } from '@/lib/cms/agency';
import { Button } from '../ui/Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { label: 'Work & Case Studies', href: '/work', index: '01' },
  { label: 'Capabilities & Services', href: '/services', index: '02' },
  { label: 'Agency Manifesto', href: '/about', index: '03' },
  { label: 'Get in Touch', href: '/contact', index: '04' }
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0, y: '-100%' }}
          animate={{ opacity: 1, y: '0%' }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <div className={styles.topBar}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800 }}>
              {agencyConfig.name}
            </div>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close navigation menu"
            >
              <X size={24} />
            </button>
          </div>

          <nav className={styles.navLinks}>
            {navItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.08 }}
              >
                <Link
                  href={item.href}
                  className={styles.linkItem}
                  onClick={onClose}
                >
                  <span className={styles.linkIndex}>{item.index}</span>
                  <span>{item.label}</span>
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className={styles.bottomInfo}>
            <Button
              href="/contact"
              variant="wheat"
              size="lg"
              showArrow
              onClick={onClose}
            >
              Start A Project
            </Button>
            <div className={styles.contactLine}>
              {agencyConfig.email} • {agencyConfig.phone}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
