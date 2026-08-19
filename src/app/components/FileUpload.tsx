'use client';

import { useCallback } from 'react';
import { useAudioStore } from '@/app/stores/audioStore';

const ACCEPTED_FORMATS = ['audio/mpeg', 'audio/wav', 'audio/flac', 'audio/mp4', 'audio/x-m4a'];
const MAX_SIZE_MB = 100;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

export function FileUpload() {
  const setAudioFile = useAudioStore(state => state.setAudioFile);

  const handleFile = useCallback((file: File) => {
    if (!ACCEPTED_FORMATS.includes(file.type)) {
      alert('Format not supported. Use MP3, WAV, FLAC, or M4A.');
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      alert(`File too large. Max size is ${MAX_SIZE_MB}MB.`);
      return;
    }

    setAudioFile(file);
  }, [setAudioFile]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  return (
    <div
      onDrop={handleDrop}
      onDragOver={e => e.preventDefault()}
      onClick={() => document.getElementById('file-input')?.click()}
      style={{
        border: '2px dashed var(--border)',
        borderRadius: 'var(--radius)',
        padding: '3rem',
        textAlign: 'center',
        cursor: 'pointer',
      }}
    >
      <p>Drag & drop an audio file here</p>
      <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
        MP3, WAV, FLAC, M4A — max {MAX_SIZE_MB}MB
      </p>
      <input
        id="file-input"
        type="file"
        accept="audio/*"
        style={{ display: 'none' }}
        onChange={handleChange}
      />
    </div>
  );
}