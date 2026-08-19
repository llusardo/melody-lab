'use client';

import { useAudioContext } from '@/app/hooks/useAudioContext';
import { FileUpload } from './components/FileUpload';
import { useAudioStore } from './stores/audioStore';
import { useAudioDecoder } from './hooks/useAudioDecoder';
import { Waveform } from './components/Waveform';
import { PlaybackControls } from './components/Controls/PlaybackControls';

export default function Home() {
  const { isReady, error } = useAudioContext();
  const audioFile = useAudioStore(state => state.audioFile);
  const audioDecoder = useAudioDecoder();

  return (
    <main>
      <h1>🎵 melody-lab</h1>
      <p>Phase 0 scaffold</p>

      <div style={{ marginTop: '1.5rem' }}>
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}

        {!error && isReady && <FileUpload />}

        {audioFile.buffer && <Waveform />}

        {audioFile.buffer && <PlaybackControls />}

              {audioFile.buffer && (
        <p>✅ Decoded: {audioFile.file?.name} — {Math.round(audioFile.duration)}s</p>
      )}
      </div>
    </main>
  );
}