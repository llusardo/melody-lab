import { create } from 'zustand';

interface AudioFile {
  file: File | null;
  buffer: AudioBuffer | null;
  duration: number;
  sampleRate: number;
}

interface PlaybackState {
  isPlaying: boolean;
  currentTime: number;
  speed: number;
  pitch: number;
}

interface LoopState {
  isLooping: boolean;
  loopStart: number | null;
  loopEnd: number | null;
}

interface Marker {
  id: string;
  time: number;
  label: string;
  color?: string;
}

interface SeparatedTracks {
  vocals: AudioBuffer | null;
  instrumental: AudioBuffer | null;
  isSeparating: boolean;
  separationProgress: number;
}

interface TrackMixer {
  vocalGain: number;
  instrumentalGain: number;
  soloTrack: 'vocals' | 'instrumental' | null;
  mutedTracks: {
    vocals: boolean;
    instrumental: boolean;
  };
}

interface AppState {
  audioFile: AudioFile;
  playback: PlaybackState;
  loop: LoopState;
  markers: Marker[];
  separatedTracks: SeparatedTracks;
  trackMixer: TrackMixer;
}

interface AppActions {
  setAudioFile: (file: File) => void;
  setAudioBuffer: (buffer: AudioBuffer, duration: number, sampleRate: number) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setCurrentTime: (time: number) => void;
}

const initialState: AppState = {
  audioFile: {
    file: null,
    buffer: null,
    duration: 0,
    sampleRate: 0,
  },
  playback: {
    isPlaying: false,
    currentTime: 0,
    speed: 1.0,
    pitch: 0,
  },
  loop: {
    isLooping: false,
    loopStart: null,
    loopEnd: null,
  },
  markers: [],
  separatedTracks: {
    vocals: null,
    instrumental: null,
    isSeparating: false,
    separationProgress: 0,
  },
  trackMixer: {
    vocalGain: 1.0,
    instrumentalGain: 1.0,
    soloTrack: null,
    mutedTracks: {
      vocals: false,
      instrumental: false,
    },
  },
};

export const useAudioStore = create<AppState & AppActions>((set) => ({
  ...initialState,
  setAudioFile: (file: File) => {
    set(state => ({
      audioFile: {
        ...state.audioFile,
        file,
      }
    }));
  },
  setAudioBuffer: (buffer: AudioBuffer, duration: number, sampleRate: number) => {
    set(state => ({
      audioFile: {
        ...state.audioFile,
        buffer,
        duration,
        sampleRate,
      }
    }));
  },
  setIsPlaying: (isPlaying: boolean) => {
    set(state => ({
      playback: { ...state.playback, isPlaying }
    }));
  },
  setCurrentTime: (time: number) => {
    set(state => ({
      playback: { ...state.playback, currentTime: time }
    }));
  },
}));