export class AudioService {
    private audioContext: AudioContext | null = null;

    async initialize(): Promise<void> {
        if (this.audioContext) return;

        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;

        if (!AudioContextClass) {
            throw new Error('Web Audio API not supported in this browser.')
        }

        this.audioContext = new AudioContextClass();

        if (this.audioContext.state === 'suspended') {
            const resume = () => {
                this.audioContext?.resume();
                document.removeEventListener('click', resume);
                document.removeEventListener('touchstart', resume);
            };
            document.addEventListener('click', resume);
            document.addEventListener('touchstart', resume);
        }

        console.log('AudioContext initialized successfully');
    }

    getContext(): AudioContext {
        if (!this.audioContext) {
            throw new Error('AudioContext not initialized. Call initialize() first.');
        }
        return this.audioContext;
  }

    async decodeAudio(arrayBuffer: ArrayBuffer): Promise<AudioBuffer> {
    try {
      return await this.getContext().decodeAudioData(arrayBuffer);
    } catch {
      throw new Error('Failed to decode audio. Try MP3, WAV, FLAC, or M4A.');
    }
  }

    createBufferSource(): AudioBufferSourceNode {
    return this.getContext().createBufferSource();
  }

  createGain(): GainNode {
    return this.getContext().createGain();
  }

  resume(): Promise<void> {
    return this.getContext().resume();
  }

  getCurrentTime(): number {
    return this.getContext().currentTime;
  }
}

export const audioService = new AudioService();