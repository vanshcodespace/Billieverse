/**
 * Web Audio API sound & music engine for Billieverse.
 * Supports a custom MP3/audio file OR a built-in dreamy ambient synthesizer,
 * plus synthesized cat purrs, balloon pops, and birthday wish sparkles.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.isMusicMuted = false;
    this.isSfxMuted = false;
    this.isMusicPlaying = false;
    this.synthTimer = null;
    this.audioEl = null;
    this.customUrl = '';
    this.volume = 0.42;
    this.playPending = false;
    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    const active = this.isMusicPlaying && !this.isMusicMuted;
    this.listeners.forEach((fn) => fn(active));
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 1;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.isMusicMuted ? 0 : this.volume;
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.isSfxMuted ? 0 : 0.75;
      this.sfxGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  configureMusic({ customTrackUrl = '', defaultVolume = 0.42 } = {}) {
    const urlChanged = this.customUrl !== customTrackUrl;
    this.customUrl = customTrackUrl;
    this.volume = defaultVolume;
    if (urlChanged && this.audioEl) {
      this.audioEl.pause();
      this.audioEl = null;
      this.isMusicPlaying = false;
      this.playPending = false;
    }
    if (this.customUrl && !this.audioEl && typeof window !== 'undefined') {
      this.audioEl = new Audio(this.customUrl);
      this.audioEl.loop = true;
      this.audioEl.preload = 'auto';
      this.audioEl.volume = this.isMusicMuted ? 0 : this.volume;
      this.audioEl.addEventListener('error', () => {
        this.playPending = false;
        this.isMusicPlaying = false;
        this.notify();
        this.startAmbientSynth();
      });
    }
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(
        this.isMusicMuted ? 0 : this.volume,
        this.ctx.currentTime,
        0.15
      );
    }
    if (this.audioEl) {
      this.audioEl.volume = this.isMusicMuted ? 0 : this.volume;
    }
  }

  startMusic() {
    if (this.isMusicMuted) return;

    if (this.customUrl) {
      try {
        if (!this.audioEl) {
          this.configureMusic({ customTrackUrl: this.customUrl, defaultVolume: this.volume });
        }
        if (this.audioEl && !this.audioEl.paused) {
          this.isMusicPlaying = true;
          this.notify();
          return;
        }
        if (this.playPending || !this.audioEl) return;

        this.audioEl.volume = this.volume;
        this.playPending = true;
        const playPromise = this.audioEl.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              this.playPending = false;
              this.isMusicPlaying = true;
              this.notify();
            })
            .catch((err) => {
              this.playPending = false;
              if (err && (err.name === 'NotAllowedError' || err.name === 'AbortError')) {
                this.isMusicPlaying = false;
                this.notify();
                return;
              }
              if (this.audioEl?.error) {
                this.isMusicPlaying = true;
                this.notify();
                this.startAmbientSynth();
              }
            });
        } else {
          this.playPending = false;
          this.isMusicPlaying = true;
          this.notify();
        }
        return;
      } catch {
        this.playPending = false;
        this.isMusicPlaying = false;
        this.notify();
        return;
      }
    }

    if (this.isMusicPlaying) return;
    this.isMusicPlaying = true;
    this.notify();
    this.startAmbientSynth();
  }

  startAmbientSynth() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.synthTimer) return;

    // Gentle dreamy progression (Dmaj7 - Bm7 - Gmaj7 - A6)
    const chords = [
      [293.66, 369.99, 440.0, 554.37], // Dmaj7
      [246.94, 293.66, 369.99, 440.0], // Bm7
      [196.0, 246.94, 293.66, 369.99], // Gmaj7
      [220.0, 277.18, 329.63, 369.99], // A6
    ];

    let step = 0;

    const playTick = () => {
      if (!this.isMusicPlaying || !this.ctx || !this.musicGain) return;
      const now = this.ctx.currentTime;
      const chordIdx = Math.floor(step / 4) % chords.length;
      const noteIdx = step % 4;
      const chord = chords[chordIdx];

      // Play soft pad at the start of each bar
      if (noteIdx === 0) {
        chord.slice(0, 3).forEach((freq) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq * 0.5, now);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.045, now + 0.9);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

          osc.connect(gain);
          gain.connect(this.musicGain);
          osc.start(now);
          osc.stop(now + 4.0);
        });
      }

      // Delicate music-box bell arpeggio note
      const melodyFreq = chord[noteIdx] * (step % 8 === 7 ? 2 : 1);
      const bell = this.ctx.createOscillator();
      const bellGain = this.ctx.createGain();
      bell.type = 'triangle';
      bell.frequency.setValueAtTime(melodyFreq, now);

      bellGain.gain.setValueAtTime(0.0001, now);
      bellGain.gain.linearRampToValueAtTime(0.06, now + 0.04);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);

      bell.connect(bellGain);
      bellGain.connect(this.musicGain);
      bell.start(now);
      bell.stop(now + 2.0);

      step += 1;
    };

    playTick();
    this.synthTimer = window.setInterval(playTick, 880);
  }

  setMusicMuted(muted) {
    this.isMusicMuted = muted;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(
        muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.12
      );
    }
    if (this.audioEl) {
      this.audioEl.volume = muted ? 0 : this.volume;
      if (muted) {
        this.audioEl.pause();
      } else if (this.isMusicPlaying) {
        this.audioEl.play().catch(() => {});
      }
    }
    this.notify();
  }

  setSfxMuted(muted) {
    this.isSfxMuted = muted;
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(
        muted ? 0 : 0.75,
        this.ctx.currentTime,
        0.08
      );
    }
  }

  /**
   * Warm cat purr sound effect using low-frequency oscillator amplitude modulation.
   */
  playPurr() {
    if (this.isSfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const duration = 1.65;

    // Fundamental warm purr rumble
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(52, now);
    osc2.frequency.setValueAtTime(104, now);

    // 25Hz purr vibration modulator
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(24, now);
    lfoGain.gain.setValueAtTime(0.18, now);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(260, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.32, now + 0.25);
    env.gain.setValueAtTime(0.28, now + duration - 0.35);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    lfo.connect(lfoGain);
    lfoGain.connect(env.gain);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);

    osc1.start(now);
    osc2.start(now);
    lfo.start(now);
    osc1.stop(now + duration);
    osc2.stop(now + duration);
    lfo.stop(now + duration);

    // Subtle affectionate high chirp ("mrrp!")
    const chirp = ctx.createOscillator();
    const chirpGain = ctx.createGain();
    chirp.type = 'sine';
    chirp.frequency.setValueAtTime(520, now + 0.06);
    chirp.frequency.exponentialRampToValueAtTime(760, now + 0.22);
    chirpGain.gain.setValueAtTime(0.0001, now + 0.06);
    chirpGain.gain.linearRampToValueAtTime(0.08, now + 0.11);
    chirpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    chirp.connect(chirpGain);
    chirpGain.connect(this.sfxGain);
    chirp.start(now + 0.06);
    chirp.stop(now + 0.3);
  }

  /**
   * Crisp balloon pop + little celebratory shimmer.
   */
  playBalloonPop() {
    if (this.isSfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;

    // Short noise burst for pop
    const bufferSize = ctx.sampleRate * 0.08;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(950, now);

    const popGain = ctx.createGain();
    popGain.gain.setValueAtTime(0.45, now);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    noise.connect(filter);
    filter.connect(popGain);
    popGain.connect(this.sfxGain);
    noise.start(now);

    // Tiny celebratory chime
    const chime = ctx.createOscillator();
    const chimeGain = ctx.createGain();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(880, now + 0.03);
    chime.frequency.exponentialRampToValueAtTime(1320, now + 0.18);
    chimeGain.gain.setValueAtTime(0.08, now + 0.03);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    chime.connect(chimeGain);
    chimeGain.connect(this.sfxGain);
    chime.start(now + 0.03);
    chime.stop(now + 0.36);
  }

  /**
   * Magical ascending sparkle for wishes, stars, and letter reveal.
   */
  playSparkleChime() {
    if (this.isSfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const notes = [587.33, 739.99, 880, 1174.66, 1479.98];
    const now = ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const start = now + idx * 0.085;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.09, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.85);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(start);
      osc.stop(start + 0.9);
    });
  }
}

export const soundEngine = new SoundEngine();
