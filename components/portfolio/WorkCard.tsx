import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/lib/cms/types';
import { Badge } from '../ui/Badge';
import styles from './WorkCard.module.css';

interface WorkCardProps {
  project: Project;
  featured?: boolean;
  className?: string;
}

export function WorkCard({
  project,
  featured = false,
  className = ''
}: WorkCardProps) {
  const themeClass = 
    project.theme === 'cherry' ? styles.themeCherry :
    project.theme === 'wheat' ? styles.themeWheat :
    project.theme === 'deepForest' ? styles.themeDeepForest : styles.themeForest;

  return (
    <Link
      href={`/work/${project.slug}`}
      className={`${styles.card} ${featured ? styles.featuredCard : ''} ${themeClass} ${className}`}
      data-cursor="project"
      data-cursor-text="VIEW PROJECT"
    >
      <div className={styles.mediaWrapper}>
        <Image
          src={project.thumbnail.src}
          alt={project.thumbnail.alt || project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
          className={styles.image}
        />
        <div className={styles.overlayInfo}>
          <Badge variant={project.theme === 'cherry' ? 'cherry' : project.theme === 'wheat' ? 'wheat' : 'deepForest'}>
            {project.category}
          </Badge>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-cream)', background: 'rgba(18,48,31,0.7)', padding: '4px 8px', borderRadius: 'var(--radius-sm)' }}>
            {project.year}
          </span>
        </div>
      </div>

      <div className={styles.contentWrapper}>
        <div className={styles.clientLabel}>{project.client}</div>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.tagline}>{project.tagline}</p>

        <div className={styles.deliverablesRow}>
          {project.deliverables.slice(0, 3).map((item, idx) => (
            <span key={idx} className={styles.deliverableTag}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
