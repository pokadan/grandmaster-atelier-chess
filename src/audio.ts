import { PieceType } from './types';

type AcousticMaterial = 'wood' | 'marble' | 'metal';
export type AmbienceMode = 'off' | 'rain' | 'fireplace' | 'study';

const PIECE_WEIGHT: Record<PieceType, number> = {
  p: 0.78,
  n: 0.95,
  b: 0.95,
  r: 1.05,
  q: 1.15,
  k: 1.24,
};

/**
 * Synthesizes realistic, tactile wooden/marble/metal chess foley via Web Audio API.
 * Zero external audio assets needed; responds organically to piece weight and board material.
 */
export class ChessAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private material: AcousticMaterial = 'wood';
  private ambienceMode: AmbienceMode = 'off';
  private ambienceGain: GainNode | null = null;
  private ambienceNodes: AudioNode[] = [];
  private ambienceInterval: number | null = null;
  private tickSide = false;
  private unlockBound = false;

  constructor() {
    if (typeof window !== 'undefined' && !this.unlockBound) {
      this.unlockBound = true;
      const unlock = () => {
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        } else if (!this.ctx && this.enabled && this.ambienceMode !== 'off') {
          this.startAmbienceNodes(this.ambienceMode);
        }
      };
      window.addEventListener('pointerdown', unlock, { passive: true });
      window.addEventListener('keydown', unlock, { passive: true });
    }
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stopAmbienceNodes();
    } else if (this.ambienceMode !== 'off') {
      this.startAmbienceNodes(this.ambienceMode);
    }
  }

  getAmbience(): AmbienceMode {
    return this.ambienceMode;
  }

  setAmbience(mode: AmbienceMode): void {
    this.ambienceMode = mode;
    this.stopAmbienceNodes();
    if (mode !== 'off' && this.enabled) {
      this.startAmbienceNodes(mode);
    }
  }

  private stopAmbienceNodes(): void {
    if (this.ambienceInterval !== null) {
      window.clearInterval(this.ambienceInterval);
      this.ambienceInterval = null;
    }
    if (this.ambienceGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.ambienceGain.gain.cancelScheduledValues(now);
        this.ambienceGain.gain.setTargetAtTime(0.0001, now, 0.08);
      } catch {
        // Ignore stopped context
      }
    }
    const nodes = this.ambienceNodes;
    const gain = this.ambienceGain;
    this.ambienceNodes = [];
    this.ambienceGain = null;
    window.setTimeout(() => {
      for (const n of nodes) {
        try {
          if (n instanceof AudioScheduledSourceNode) n.stop();
          n.disconnect();
        } catch {
          // Ignore already stopped
        }
      }
      try {
        gain?.disconnect();
      } catch {
        // Ignore
      }
    }, 320);
  }

  private startAmbienceNodes(mode: AmbienceMode): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Create a 3-second looping brown/pink-ish noise buffer for organic textures
    const len = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.025 * white) / 1.025;
      data[i] = last * 3.1;
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.connect(ctx.destination);
    this.ambienceGain = master;
    const nodes: AudioNode[] = [];

    if (mode === 'rain') {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1150;
      filter.Q.value = 0.55;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.14;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const lowShelf = ctx.createBiquadFilter();
      lowShelf.type = 'lowpass';
      lowShelf.frequency.value = 2800;

      src.connect(filter);
      filter.connect(lowShelf);
      lowShelf.connect(master);

      src.start();
      lfo.start();
      nodes.push(src, filter, lfo, lfoGain, lowShelf);
      master.gain.setTargetAtTime(0.16, ctx.currentTime, 0.35);
    } else if (mode === 'fireplace') {
      // Warm low hearth rumble
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 340;
      src.connect(lp);
      lp.connect(master);
      src.start();
      nodes.push(src, lp);
      master.gain.setTargetAtTime(0.2, ctx.currentTime, 0.35);

      // Gentle random wood crackles
      this.ambienceInterval = window.setInterval(() => {
        if (!this.ctx || !this.noiseBuffer || this.ambienceMode !== 'fireplace' || !this.enabled) return;
        if (Math.random() > 0.62) return;
        const now = this.ctx.currentTime + Math.random() * 0.08;
        const pop = this.ctx.createBufferSource();
        pop.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1800 + Math.random() * 2400;
        bp.Q.value = 4.2;
        const g = this.ctx.createGain();
        const amp = 0.018 + Math.random() * 0.04;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(amp, now + 0.002);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.02 + Math.random() * 0.025);
        pop.connect(bp);
        bp.connect(g);
        g.connect(master);
        pop.start(now);
        pop.stop(now + 0.055);
      }, 260);
    } else if (mode === 'study') {
      // Ultra-soft warm room tone + gentle library wall-clock tick-tock
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 210;
      const toneGain = ctx.createGain();
      toneGain.gain.value = 0.06;
      src.connect(lp);
      lp.connect(toneGain);
      toneGain.connect(master);
      src.start();
      nodes.push(src, lp, toneGain);
      master.gain.setTargetAtTime(0.32, ctx.currentTime, 0.35);

      this.ambienceInterval = window.setInterval(() => {
        if (!this.ctx || !this.noiseBuffer || this.ambienceMode !== 'study' || !this.enabled) return;
        this.tickSide = !this.tickSide;
        const now = this.ctx.currentTime;
        const tick = this.ctx.createBufferSource();
        tick.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = this.tickSide ? 2200 : 1750;
        bp.Q.value = 7.5;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.026, now + 0.002);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);
        tick.connect(bp);
        bp.connect(g);
        g.connect(master);
        tick.start(now);
        tick.stop(now + 0.032);
      }, 1000);
    }

    this.ambienceNodes = nodes;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setMaterial(material: AcousticMaterial): void {
    this.material = material;
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.noiseBuffer && this.ctx) {
      const len = this.ctx.sampleRate * 0.5;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buf;
    }
    return this.ctx;
  }

  /** Soft felt brush when picking up a piece */
  playPickup(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.08);
  }

  /** Weighted piece placement thock/clack */
  playPlace(piece: PieceType = 'p', intensity = 1.0, delaySec = 0): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime + delaySec;
    const weight = PIECE_WEIGHT[piece] ?? 1.0;
    const jitter = 0.95 + Math.random() * 0.1;

    // 1. Short transient contact click (filtered noise)
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const clickFilter = ctx.createBiquadFilter();
    clickFilter.type = 'bandpass';

    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    const clickGain = ctx.createGain();

    if (this.material === 'wood') {
      // Rich hollow walnut board resonance + weighted boxwood thock
      clickFilter.frequency.setValueAtTime((780 / Math.sqrt(weight)) * jitter, now);
      clickFilter.Q.value = 3.2;

      clickGain.gain.setValueAtTime(0.0001, now);
      clickGain.gain.linearRampToValueAtTime(0.32 * intensity, now + 0.004);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

      bodyOsc.type = 'triangle';
      bodyOsc.frequency.setValueAtTime((165 / weight) * jitter, now);
      bodyOsc.frequency.exponentialRampToValueAtTime((72 / weight) * jitter, now + 0.085);

      bodyGain.gain.setValueAtTime(0.0001, now);
      bodyGain.gain.linearRampToValueAtTime(0.28 * intensity, now + 0.005);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
    } else if (this.material === 'marble') {
      // Crisp Carrara stone clack with high crystalline resonance
      clickFilter.frequency.setValueAtTime((2250 / Math.sqrt(weight)) * jitter, now);
      clickFilter.Q.value = 6.5;

      clickGain.gain.setValueAtTime(0.0001, now);
      clickGain.gain.linearRampToValueAtTime(0.36 * intensity, now + 0.002);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);

      bodyOsc.type = 'sine';
      bodyOsc.frequency.setValueAtTime((920 / weight) * jitter, now);
      bodyOsc.frequency.exponentialRampToValueAtTime((420 / weight) * jitter, now + 0.045);

      bodyGain.gain.setValueAtTime(0.0001, now);
      bodyGain.gain.linearRampToValueAtTime(0.18 * intensity, now + 0.002);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    } else {
      // Dampened satin-brass & basalt luxury metallic clink-thud
      clickFilter.frequency.setValueAtTime((1450 / Math.sqrt(weight)) * jitter, now);
      clickFilter.Q.value = 5.0;

      clickGain.gain.setValueAtTime(0.0001, now);
      clickGain.gain.linearRampToValueAtTime(0.28 * intensity, now + 0.003);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

      bodyOsc.type = 'sine';
      bodyOsc.frequency.setValueAtTime((540 / weight) * jitter, now);
      bodyOsc.frequency.exponentialRampToValueAtTime((240 / weight) * jitter, now + 0.11);

      bodyGain.gain.setValueAtTime(0.0001, now);
      bodyGain.gain.linearRampToValueAtTime(0.16 * intensity, now + 0.004);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    }

    noise.connect(clickFilter);
    clickFilter.connect(clickGain);
    clickGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.12);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(ctx.destination);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.14);

    // Subtle micro-settle second tap for weighted realism
    if (intensity >= 0.8) {
      const microOsc = ctx.createOscillator();
      const microGain = ctx.createGain();
      microOsc.type = 'sine';
      microOsc.frequency.setValueAtTime((240 / weight) * jitter, now + 0.048);
      microGain.gain.setValueAtTime(0.0001, now + 0.048);
      microGain.gain.linearRampToValueAtTime(0.05 * intensity, now + 0.052);
      microGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
      microOsc.connect(microGain);
      microGain.connect(ctx.destination);
      microOsc.start(now + 0.048);
      microOsc.stop(now + 0.09);
    }
  }

  /** Capture: sharp piece knock + solid placement + soft tray landing */
  playCapture(piece: PieceType = 'p'): void {
    this.playPlace(piece, 1.15, 0);
    // Soft knock of captured piece landing on the felt tray
    this.playPlace('p', 0.42, 0.24);
  }

  /** Castling: rhythmic double placement (King then Rook) */
  playCastle(): void {
    this.playPlace('k', 1.0, 0);
    this.playPlace('r', 0.9, 0.16);
  }

  /** Subtle warm resonant bell chime on Check */
  playCheck(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.06;

    const freqs = [587.33, 880.0]; // D5 + A5 tense open fifth
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.09 : 0.055, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.58);
    });
  }

  /** Ascending harmonic chime on Promotion */
  playPromote(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const t = now + i * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.075, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  }

  /** Crisp mechanical wooden chess clock plunger click-clack */
  playClockPress(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime + 0.03;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.Q.value = 5.5;

    const clickGain = ctx.createGain();
    clickGain.gain.setValueAtTime(0.0001, now);
    clickGain.gain.linearRampToValueAtTime(0.085, now + 0.002);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    src.connect(filter);
    filter.connect(clickGain);
    clickGain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.03);

    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(380, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.038);
    oscGain.gain.setValueAtTime(0.0001, now);
    oscGain.gain.linearRampToValueAtTime(0.055, now + 0.003);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  /** Warm orchestral studio chord on Checkmate / Victory */
  playGameOver(isDraw: boolean): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.1;
    const notes = isDraw ? [392.0, 493.88, 587.33] : [261.63, 329.63, 392.0, 523.25];
    notes.forEach((freq, i) => {
      const t = now + i * 0.07;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.075, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 1.3);
    });
  }
}
