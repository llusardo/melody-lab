'use client';

import { useEffect, useRef } from 'react';
import { useAudioStore } from '@/app/stores/audioStore';

export function Waveform() {
  const buffer = useAudioStore(state => state.audioFile.buffer);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!buffer || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const data = buffer.getChannelData(0);
    const step = Math.floor(data.length / width);

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#667eea';

    for (let x = 0; x < width; x++) {
      let max = 0;
      for (let i = 0; i < step; i++) {
        const value = Math.abs(data[x * step + i]);
        if (value > max) max = value;
      }
      const barHeight = max * height;
      ctx.fillRect(x, (height - barHeight) / 2, 1, barHeight);
    }
  }, [buffer]);

  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={200}
      style={{ width: '100%', height: '200px', background: 'var(--bg-secondary)' }}
    />
  );
}