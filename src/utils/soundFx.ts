export type SoundEffectName =
  | 'click'
  | 'pop'
  | 'windowOpen'
  | 'windowClose'
  | 'minimize'
  | 'maximize'
  | 'copy';

const MUTE_STORAGE_KEY = 'jm-cozy-os-muted';

class CozySoundSynthesizer {
  private ctx: AudioContext | null = null;
  private muted: boolean;

  constructor() {
    this.muted = this.readInitialMuteState();
  }

  private readInitialMuteState(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(MUTE_STORAGE_KEY, String(nextMuted));
      } catch {
        // Ignore storage restrictions
      }
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    if (!this.muted) {
      this.play('pop');
    }
    return this.muted;
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined' || this.muted) return null;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      // Respect browser autoplay policies: resume lazily on user gesture
      this.ctx.resume().catch(() => {
        // Ignore if called outside an active user gesture
      });
    }

    return this.ctx;
  }

  private playTone(
    startFreq: number,
    endFreq: number,
    durationSec: number,
    type: OscillatorType,
    peakGain: number,
    delaySec = 0,
  ): void {
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, endFreq),
        now + durationSec,
      );
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.01);
  }

  public play(name: SoundEffectName): void {
    if (this.muted) return;

    switch (name) {
      case 'click':
        this.playTone(540, 320, 0.045, 'triangle', 0.055);
        break;
      case 'pop':
        this.playTone(380, 660, 0.075, 'sine', 0.065);
        break;
      case 'windowOpen':
        this.playTone(392, 523.25, 0.09, 'sine', 0.055, 0);
        this.playTone(523.25, 659.25, 0.11, 'sine', 0.05, 0.055);
        break;
      case 'windowClose':
        this.playTone(523.25, 349.23, 0.09, 'sine', 0.05, 0);
        this.playTone(349.23, 261.63, 0.1, 'triangle', 0.04, 0.045);
        break;
      case 'minimize':
        this.playTone(580, 290, 0.1, 'sine', 0.05);
        break;
      case 'maximize':
        this.playTone(340, 620, 0.1, 'sine', 0.055);
        break;
      case 'copy':
        this.playTone(587.33, 587.33, 0.06, 'sine', 0.05, 0);
        this.playTone(880, 880, 0.09, 'sine', 0.055, 0.055);
        break;
    }
  }
}

export const soundFx = new CozySoundSynthesizer();
