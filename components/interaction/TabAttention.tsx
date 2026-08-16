'use client';

import { useEffect } from 'react';
import { agencyConfig } from '@/lib/cms/agency';

interface TabAttentionProps {
  defaultTitle?: string;
}

export function TabAttention({ defaultTitle }: TabAttentionProps) {
  useEffect(() => {
    let originalTitle = defaultTitle || document.title || agencyConfig.name;
    let restoreTimeout: NodeJS.Timeout | null = null;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Capture the latest title before switching
        if (document.title !== 'Welcome back ✨' && !document.title.includes('Missing you')) {
          originalTitle = document.title;
        }
        if (restoreTimeout) clearTimeout(restoreTimeout);
        document.title = "Missing you already 👀";
      } else {
        document.title = "Welcome back ✨";
        if (restoreTimeout) clearTimeout(restoreTimeout);
        restoreTimeout = setTimeout(() => {
          document.title = originalTitle;
        }, 2000);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (restoreTimeout) clearTimeout(restoreTimeout);
      if (document.title === 'Missing you already 👀' || document.title === 'Welcome back ✨') {
        document.title = originalTitle;
      }
    };
  }, [defaultTitle]);

  return null;
}
