/* ==========================================================================
   CYRUS HACKATHON - SOOTHING & GENTLE AMBIENT AUDIO SYNTHESIZER (PURE BELL ICON)
   ========================================================================== */

class ArcaneAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.masterGain = null;
    this.oscillators = [];
    this.filter = null;
    
    this.toggleBtn = document.getElementById('audio-toggle-btn');
    if (this.toggleBtn) {
      this.toggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.toggleAudio();
      });
    }

    // Auto unlock context on user gesture
    const unlock = () => {
      this.initContext();
      document.removeEventListener('click', unlock);
      document.removeEventListener('keydown', unlock);
    };
    document.addEventListener('click', unlock, { once: true });
    document.addEventListener('keydown', unlock, { once: true });
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(380, this.ctx.currentTime);

      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleAudio() {
    this.initContext();

    if (this.isPlaying) {
      this.isPlaying = false;
      this.stopAmbientPad();
      this.updateBtnUI(false);
    } else {
      this.isPlaying = true;
      this.startAmbientPad();
      this.updateBtnUI(true);
      this.playSpellChime();
    }
  }

  updateBtnUI(active) {
    if (!this.toggleBtn) return;
    this.toggleBtn.textContent = active ? '🔔' : '🔕';
    if (active) {
      this.toggleBtn.classList.add('active');
    } else {
      this.toggleBtn.classList.remove('active');
    }
  }

  startAmbientPad() {
    if (!this.ctx) return;
    this.stopAmbientPad();

    const freqs = [174.61, 220.00, 261.63, 329.63, 392.00];
    const now = this.ctx.currentTime;

    // Fade in master gain smoothly
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0, now);
    this.masterGain.gain.linearRampToValueAtTime(0.04, now + 1.5);

    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(0.1 + idx * 0.05, now);
      lfoGain.gain.setValueAtTime(1.5, now);
      lfo.connect(osc.frequency);
      lfo.start(now);

      gain.gain.setValueAtTime(0.025, now);

      osc.connect(gain);
      gain.connect(this.filter);
      osc.start(now);

      this.oscillators.push({ osc, gain, lfo });
    });
  }

  stopAmbientPad() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    // Immediately ramp master gain to 0
    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0, now + 0.2);
    }

    // Stop and disconnect all existing oscillators
    this.oscillators.forEach(item => {
      try {
        item.osc.stop(now + 0.25);
        if (item.lfo) item.lfo.stop(now + 0.25);
      } catch (e) {}
    });
    this.oscillators = [];
  }

  playSpellChime() {
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(1760, now + 0.3);

      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    } catch (e) {}
  }

  playSealBreakSound() {
    if (!this.ctx || !this.isPlaying) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.3);

      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    } catch (e) {}
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.arcaneAudio = new ArcaneAudioEngine();
});
