'use client';

import { useAudioContext } from '@/app/hooks/useAudioContext';
import { FileUpload } from './components/FileUpload';
import { useAudioStore } from './stores/audioStore';

export default function Home() {
  const { isReady, error } = useAudioContext();
  const audioFile = useAudioStore(state => state.audioFile);

  return (
    <main>
      <h1>🎵 melody-lab</h1>
      <p>Phase 0 scaffold</p>

      <div style={{ marginTop: '1.5rem' }}>
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}

        {!error && isReady && <FileUpload />}

        {audioFile.file && <p>✅ Loaded: {audioFile.file.name}</p>}
      </div>
    </main>
  );
}