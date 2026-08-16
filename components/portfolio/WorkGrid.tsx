'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project, ProjectCategory } from '@/lib/cms/types';
import { WorkCard } from './WorkCard';
import styles from './WorkGrid.module.css';
import { trackEvent } from '@/lib/analytics';

const categories: ProjectCategory[] = [
  'ALL',
  'VIDEO',
  'IMAGE',
  'WEDDING',
  'CONTENT',
  'SEO',
  'MARKETING'
];

interface WorkGridProps {
  projects: Project[];
  initialCategory?: ProjectCategory;
  showFilters?: boolean;
}

export function WorkGrid({
  projects,
  initialCategory = 'ALL',
  showFilters = true
}: WorkGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>(initialCategory);

  const handleCategorySelect = (category: ProjectCategory) => {
    setSelectedCategory(category);
    trackEvent('portfolio_filter', { category });
  };

  const filteredProjects = selectedCategory === 'ALL'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {showFilters && (
        <div 
          className={styles.filterNav} 
          role="tablist" 
          aria-label="Filter portfolio projects by creative discipline"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`${styles.filterBtn} ${selectedCategory === category ? styles.activeFilter : ''}`}
              onClick={() => handleCategorySelect(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {/* Screen reader live region for filter updates */}
      <div className="sr-only" aria-live="polite">
        Showing {filteredProjects.length} projects for category {selectedCategory}
      </div>

      <motion.div 
        layout 
        className={styles.grid}
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <WorkCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className={styles.emptyState}>
          <p>No projects found in this category at this time.</p>
        </div>
      )}
    </div>
  );
}
