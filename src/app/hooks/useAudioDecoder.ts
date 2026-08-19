'use client';

import { useEffect } from 'react';
import { useAudioStore } from '@/app/stores/audioStore';
import { audioService } from '@/app/services/audioService';

export function useAudioDecoder() {
  const file = useAudioStore(state => state.audioFile.file);
  const setAudioBuffer = useAudioStore(state => state.setAudioBuffer);

  useEffect(() => {
    if (!file) return;

    const decode = async () => {
      const arrayBuffer = await file.arrayBuffer();
      const audioBuffer = await audioService.decodeAudio(arrayBuffer);
      setAudioBuffer(audioBuffer, audioBuffer.duration, audioBuffer.sampleRate);
    };

    decode();
  }, [file, setAudioBuffer]);
}