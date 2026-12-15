// Hybrid Audio Engine for DJ NKD EPK
// Plays real MP3/M4A official audio previews when track.previewUrl is present,
// and generates distinct multi-instrument Web Audio grooves per track when no external preview exists.

class CyberSynthEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.analyser = null;
    this.noiseBuffer = null;
    this.audioEl = null;
    this.mode = 'idle'; // 'mp3' | 'synth' | 'idle'
    this.isPlaying = false;
    this.currentTrack = null;
    this.stepIndex = 0;
    this.nextNoteTime = 0;
    this.timerId = null;
    this.volume = 0.72;
    this.progress = 0;
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    const state = {
      isPlaying: this.isPlaying,
      currentTrack: this.currentTrack,
      volume: this.volume,
      mode: this.mode,
      progress: this.progress
    };
    this.listeners.forEach((fn) => fn(state));
  }

  ensureAudioEl() {
    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.preload = 'none';
      this.audioEl.volume = this.volume;

      this.audioEl.addEventListener('timeupdate', () => {
        if (this.audioEl && this.audioEl.duration) {
          this.progress = this.audioEl.currentTime / this.audioEl.duration;
          this.notify();
        }
      });

      this.audioEl.addEventListener('ended', () => {
        this.isPlaying = false;
        this.mode = 'idle';
        this.progress = 0;
        this.notify();
      });

      this.audioEl.addEventListener('error', () => {
        if (this.currentTrack && this.isPlaying && this.mode === 'mp3') {
          this.startSynth(this.currentTrack);
        }
      });
    }
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 12;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.003;
      compressor.release.value = 0.15;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.78;

      this.masterGain.connect(compressor);
      compressor.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      const bufferSize = this.ctx.sampleRate * 0.4;
      this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.audioEl) {
      this.audioEl.volume = this.volume;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.02);
    }
    this.notify();
  }

  playTrack(track) {
    if (this.isPlaying && this.currentTrack?.id === track.id) {
      this.stop();
      return;
    }

    this.stop();
    this.currentTrack = track;
    this.progress = 0;

    if (track.previewUrl) {
      this.ensureAudioEl();
      this.audioEl.src = track.previewUrl;
      this.audioEl.volume = this.volume;
      this.mode = 'mp3';
      this.isPlaying = true;
      this.audioEl.play().catch(() => {
        this.startSynth(track);
      });
      this.notify();
      return;
    }

    this.startSynth(track);
  }

  startSynth(track) {
    this.initContext();
    this.currentTrack = track;
    this.stepIndex = 0;
    this.mode = 'synth';
    this.isPlaying = true;
    this.nextNoteTime = this.ctx.currentTime + 0.05;

    if (this.timerId) clearInterval(this.timerId);
    this.timerId = setInterval(() => this.scheduler(), 25);
    this.notify();
  }

  stop() {
    this.isPlaying = false;
    this.mode = 'idle';
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.notify();
  }

  scheduler() {
    if (!this.isPlaying || this.mode !== 'synth' || !this.ctx || !this.currentTrack) return;
    const lookahead = 0.12;
    while (this.nextNoteTime < this.ctx.currentTime + lookahead) {
      this.scheduleStep(this.stepIndex, this.nextNoteTime);
      const bpm = this.currentTrack.synthPreset?.bpm || 126;
      const secondsPer16th = 60.0 / bpm / 4;
      this.nextNoteTime += secondsPer16th;
      this.stepIndex = (this.stepIndex + 1) % 16;
    }
  }

  scheduleStep(step, time) {
    const preset = this.currentTrack.synthPreset || {
      bpm: 126,
      style: 'house',
      bass: [55, 55, 65.41, 73.42],
      melody: [220, 0, 261.63, 293.66, 329.63, 0, 293.66, 261.63],
      chords: [[220, 261.63, 329.63]],
      filterBase: 500
    };

    const style = preset.style || 'house';

    // Distinct Drum Patterns by Style
    if (style === 'breaks') {
      // Syncopated breakbeat kick
      if (step === 0 || step === 6 || step === 10) this.triggerKick(time, 155, 0.28);
      if (step === 4 || step === 12) this.triggerClap(time, 0.3);
      if (step % 2 === 0) this.triggerHat(time, 0.05, 0.14);
    } else if (style === 'dub') {
      // Laid-back atmospheric deep pulse
      if (step % 4 === 0) this.triggerKick(time, 120, 0.35);
      if (step === 4 || step === 12) this.triggerClap(time, 0.16);
      if (step % 4 === 2) this.triggerHat(time, 0.12, 0.14);
    } else if (style === 'festival') {
      // Big-room punchy kick + snappy offbeat hats
      if (step % 4 === 0) this.triggerKick(time, 165, 0.32);
      if (step === 4 || step === 12) this.triggerClap(time, 0.28);
      if (step % 4 === 2) this.triggerHat(time, 0.14, 0.24);
      if (step === 14 || step === 15) this.triggerClap(time, 0.18);
    } else {
      // Classic House 4/4 groove
      if (step % 4 === 0) this.triggerKick(time, 140, 0.3);
      if (step === 4 || step === 12) this.triggerClap(time, 0.22);
      if (step % 4 === 2) this.triggerHat(time, 0.12, 0.2);
      else if (step % 2 === 1) this.triggerHat(time, 0.035, 0.08);
    }

    // Bassline
    const bassArr = preset.bass || [55, 55, 65.41, 73.42];
    const bassFreq = bassArr[step % bassArr.length];
    if (bassFreq > 0 && (style === 'breaks' || step % 4 !== 0 || step === 0)) {
      this.triggerBass(time, bassFreq, preset.filterBase || 480, style);
    }

    // Lead / Pluck Melody
    const melArr = preset.melody || [];
    if (melArr.length > 0) {
      const melFreq = melArr[step % melArr.length];
      if (melFreq > 0) {
        this.triggerMelodyPluck(time, melFreq, style);
      }
    }

    // Warm Chord Stab on downbeats (0 and 8)
    const chords = preset.chords || [];
    if (chords.length > 0 && (step === 0 || step === 8)) {
      const chord = chords[(step === 0 ? 0 : 1) % chords.length];
      this.triggerChordPad(time, chord, style);
    }
  }

  triggerKick(time, startFreq, duration) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.07);
    osc.frequency.exponentialRampToValueAtTime(28, time + duration);
    gain.gain.setValueAtTime(0.9, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + duration + 0.02);
  }

  triggerHat(time, duration, level) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(7500, time);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(level, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(time);
    src.stop(time + duration + 0.02);
  }

  triggerClap(time, level) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1900, time);
    filter.Q.value = 1.5;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(level, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(time);
    src.stop(time + 0.16);
  }

  triggerBass(time, freq, filterBase, style) {
    const osc = this.ctx.createOscillator();
    osc.type = style === 'dub' ? 'triangle' : style === 'festival' ? 'sawtooth' : 'square';
    osc.frequency.setValueAtTime(freq, time);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.setValueAtTime(style === 'breaks' ? 8 : 5, time);
    filter.frequency.setValueAtTime(filterBase * 0.8, time);
    filter.frequency.exponentialRampToValueAtTime(filterBase * 2.4, time + 0.03);
    filter.frequency.exponentialRampToValueAtTime(filterBase * 0.6, time + 0.17);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.24, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.2);
  }

  triggerMelodyPluck(time, freq, style) {
    const osc = this.ctx.createOscillator();
    osc.type = style === 'indian' ? 'triangle' : style === 'festival' ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(freq, time);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, time);
    filter.frequency.exponentialRampToValueAtTime(600, time + 0.22);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.18, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.24);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.26);
  }

  triggerChordPad(time, freqs, style) {
    freqs.forEach((f) => {
      const osc = this.ctx.createOscillator();
      osc.type = style === 'dub' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, time);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.065, time + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.52);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + 0.55);
    });
  }

  getFrequencyData(targetArray) {
    if (!this.isPlaying) {
      for (let i = 0; i < targetArray.length; i++) {
        targetArray[i] = Math.max(4, targetArray[i] * 0.88);
      }
      return false;
    }

    if (this.mode === 'mp3') {
      const now = performance.now() * 0.006;
      const gainScale = 0.4 + this.volume * 0.6;
      for (let i = 0; i < targetArray.length; i++) {
        const bassWeight = i < 10 ? 1.25 : i < 24 ? 0.95 : 0.68;
        const val =
          (120 +
            75 * Math.sin(now * 2.3 + i * 0.45) +
            45 * Math.cos(now * 3.7 - i * 0.72)) *
          bassWeight *
          gainScale;
        targetArray[i] = Math.max(18, Math.min(255, Math.round(val)));
      }
      return true;
    }

    if (!this.analyser) return false;
    this.analyser.getByteFrequencyData(targetArray);
    return true;
  }
}

export const synthEngine = new CyberSynthEngine();
