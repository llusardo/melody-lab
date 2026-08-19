'use client';

import { useEffect, useState } from 'react';
import { audioService } from '@/app/services/audioService';

export function useAudioContext() {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        await audioService.initialize();
        setIsReady(true);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to initialize audio';
        setError(message);
      }
    };

    init();
  }, []);

  return { isReady, error };
}