'use client';

import { useAudioContext } from '@/app/hooks/useAudioContext';

export default function Home() {
  const { isReady, error } = useAudioContext();

  return (
    <main>
      <h1>🎵 melody-lab</h1>
      <p>Phase 0 scaffold</p>

      <div style={{ marginTop: '1.5rem' }}>
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        {!error && (
          <p style={{ color: 'green' }}>
            AudioContext: {isReady ? '✅ Ready' : '⏳ Initializing...'}
          </p>
        )}
      </div>
    </main>
  );
}