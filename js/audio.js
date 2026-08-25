/**
 * audio.js - Web Audio API Meditative Sound Synthesizer
 * Vidya Parayana Student App
 */

import { StorageService } from './storage.js';

export const AudioService = {
  ctx: null,
  tanpuraOscs: [],
  tanpuraGain: null,
  isTanpuraPlaying: false,

  init() {
    // Lazy initialize AudioContext upon first user gesture
    const unlockAudio = () => {
      this.getAudioContext();
      document.removeEventListener('click', unlockAudio);
      document.removeEventListener('touchstart', unlockAudio);
      document.removeEventListener('keydown', unlockAudio);
    };

    document.addEventListener('click', unlockAudio);
    document.addEventListener('touchstart', unlockAudio);
    document.addEventListener('keydown', unlockAudio);
  },

  getAudioContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  },

  // Synthesize Temple Bell / Tibetan Bowl Chime on Count
  playBell(isMalaComplete = false) {
    const settings = StorageService.getSettings();
    if (!settings.bellEnabled) return;

    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;
      const masterVolume = settings.bellVolume !== undefined ? settings.bellVolume : 0.7;

      if (isMalaComplete) {
        // Grand Temple Bell Fanfare on 108 Completion
        this.playMalaFanfare(now, masterVolume);
      } else {
        // Single Bead Chime (528 Hz Solfeggio / Brass harmonic)
        const fundamental = 528;
        const freqs = [fundamental, fundamental * 1.5, fundamental * 2.76, fundamental * 5.4];
        const gains = [0.6, 0.3, 0.15, 0.05];

        freqs.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = i === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, now);

          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(gains[i] * masterVolume, now + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now);
          osc.stop(now + 0.9);
        });
      }
    } catch (e) {
      console.warn("Audio chime playback error:", e);
    }
  },

  playMalaFanfare(startTime, masterVolume) {
    const ctx = this.getAudioContext();
    const chords = [
      { freq: 432, time: startTime },
      { freq: 540, time: startTime + 0.2 },
      { freq: 648, time: startTime + 0.4 },
      { freq: 864, time: startTime + 0.6 }
    ];

    chords.forEach((note) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, note.time);

      gain.gain.setValueAtTime(0, note.time);
      gain.gain.linearRampToValueAtTime(0.5 * masterVolume, note.time + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, note.time + 2.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(note.time);
      osc.stop(note.time + 2.6);
    });
  },

  // Meditative Continuous Tanpura Drone Synthesizer
  toggleTanpuraDrone() {
    if (this.isTanpuraPlaying) {
      this.stopTanpura();
      return false;
    } else {
      this.startTanpura();
      return true;
    }
  },

  startTanpura() {
    try {
      const ctx = this.getAudioContext();
      const settings = StorageService.getSettings();
      const volume = settings.tanpuraVolume !== undefined ? settings.tanpuraVolume : 0.4;

      this.stopTanpura();

      this.tanpuraGain = ctx.createGain();
      this.tanpuraGain.gain.setValueAtTime(0, ctx.currentTime);
      this.tanpuraGain.gain.linearRampToValueAtTime(volume * 0.4, ctx.currentTime + 1.5);
      this.tanpuraGain.connect(ctx.destination);

      // Tanpura Strings (Pa - Sa - Sa - Sa in Key of D ~ 146.83 Hz)
      const droneFreqs = [146.83, 220.0, 293.66, 293.66 * 1.005];

      droneFreqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const oscGain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(500 + idx * 80, ctx.currentTime);

        oscGain.gain.setValueAtTime(0.2, ctx.currentTime);

        // Low frequency pulse (LFO) for authentic Tanpura resonance
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(0.2 + idx * 0.05, ctx.currentTime);
        lfoGain.gain.setValueAtTime(0.08, ctx.currentTime);
        lfo.connect(lfoGain.gain);
        lfo.start();

        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(this.tanpuraGain);

        osc.start();
        this.tanpuraOscs.push(osc, lfo);
      });

      this.isTanpuraPlaying = true;
    } catch (e) {
      console.warn("Tanpura start error", e);
    }
  },

  stopTanpura() {
    if (this.tanpuraGain && this.ctx) {
      this.tanpuraGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.6);
      setTimeout(() => {
        this.tanpuraOscs.forEach(osc => {
          try { osc.stop(); osc.disconnect(); } catch (e) {}
        });
        this.tanpuraOscs = [];
        this.tanpuraGain = null;
      }, 700);
    }
    this.isTanpuraPlaying = false;
  },

  setBellVolume(val) {
    const settings = StorageService.getSettings();
    settings.bellVolume = parseFloat(val);
    StorageService.saveSettings(settings);
  },

  setTanpuraVolume(val) {
    const settings = StorageService.getSettings();
    settings.tanpuraVolume = parseFloat(val);
    StorageService.saveSettings(settings);
    if (this.tanpuraGain && this.ctx) {
      this.tanpuraGain.gain.setValueAtTime(parseFloat(val) * 0.4, this.ctx.currentTime);
    }
  }
};
