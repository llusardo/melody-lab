'use client';

import { usePlayback } from '@/app/hooks/usePlayback';
import { useAudioStore } from '@/app/stores/audioStore';

export function PlaybackControls() {
  const buffer = useAudioStore(state => state.audioFile.buffer);
  const { toggle, isPlaying } = usePlayback();

  if (!buffer) return null;

  return (
    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
      <button onClick={toggle}>
        {isPlaying ? '⏸ Pause' : '▶ Play'}
      </button>
    </div>
  );
}