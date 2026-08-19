'use client';

import { useRef, useCallback } from 'react';
import { useAudioStore } from '@/app/stores/audioStore';
import { audioService } from '@/app/services/audioService';

export function usePlayback() {
  const buffer = useAudioStore(state => state.audioFile.buffer);
  const currentTime = useAudioStore(state => state.playback.currentTime);
  const isPlaying = useAudioStore(state => state.playback.isPlaying);
  const setIsPlaying = useAudioStore(state => state.setIsPlaying);
  const setCurrentTime = useAudioStore(state => state.setCurrentTime);

  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const startTimeRef = useRef<number>(0);

  const play = useCallback(() => {
    if (!buffer) return;

    const source = audioService.createBufferSource();
    source.buffer = buffer;
    source.connect(audioService.getContext().destination);
    source.start(0, currentTime);

    source.onended = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    sourceRef.current = source;
    startTimeRef.current = audioService.getCurrentTime() - currentTime;
    setIsPlaying(true);
  }, [buffer, currentTime, setIsPlaying, setCurrentTime]);

  const pause = useCallback(() => {
    if (!sourceRef.current) return;

    const elapsed = audioService.getCurrentTime() - startTimeRef.current;
    setCurrentTime(elapsed);
    sourceRef.current.stop();
    sourceRef.current = null;
    setIsPlaying(false);
  }, [setIsPlaying, setCurrentTime]);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  return { toggle, isPlaying };
}