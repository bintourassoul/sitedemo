// Synthétiseur d'ambiance feutrée (jazz lounge nocturne très doux) via Web Audio API
// Aucun fichier audio externe requis : fonctionnement 100 % autonome et fluide.

class VelvetLoungeAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private isPlaying = false;
  private chordIndex = 0;

  // Accords feutrés (Dm9 -> G13 -> Cmaj9 -> A7alt doux) en fréquences Hz
  private readonly chords: number[][] = [
    [146.83, 220.0, 261.63, 329.63, 392.0],  // Dm9
    [196.0, 246.94, 293.66, 349.23, 440.0],  // G13
    [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
    [110.0, 164.81, 220.0, 261.63, 329.63],  // Am9
  ];

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public start(): void {
    if (this.isPlaying) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.055, this.ctx.currentTime + 1.8);
      this.masterGain.connect(this.ctx.destination);

      this.isPlaying = true;
      this.playWarmPadChord();

      this.intervalId = window.setInterval(() => {
        if (this.isPlaying) {
          this.playWarmPadChord();
        }
      }, 5400);
    } catch {
      this.isPlaying = false;
    }
  }

  private playWarmPadChord(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const notes = this.chords[this.chordIndex % this.chords.length];
    this.chordIndex++;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, now);
    filter.Q.setValueAtTime(0.7, now);
    filter.connect(this.masterGain);

    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      // Légère désaccordage analogique chaleureux
      osc.frequency.setValueAtTime(freq * (1 + (idx - 2) * 0.0012), now);

      const startDelay = idx * 0.09;
      noteGain.gain.setValueAtTime(0.0001, now + startDelay);
      noteGain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.24 : 0.12, now + startDelay + 1.5);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 5.3);

      osc.connect(noteGain);
      noteGain.connect(filter);

      osc.start(now + startDelay);
      osc.stop(now + 5.45);
    });
  }

  public stop(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx && this.masterGain) {
      try {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      } catch {
        // ignore audio teardown errors
      }
    }
  }

  public getState(): boolean {
    return this.isPlaying;
  }
}

export const ambientAudio = new VelvetLoungeAudio();
