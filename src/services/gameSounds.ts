// Game Sound Effects Service
// Uses Web Audio API to generate spooky sound effects

class GameSounds {
  private audioContext: AudioContext | null = null;
  private masterVolume = 0.3;

  private getContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.audioContext;
  }

  // Play a tone with specific frequency and duration
  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume = 1) {
    const ctx = this.getContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;
    gainNode.gain.value = this.masterVolume * volume;

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  }

  // Spooky ghost sound
  ghost() {
    const ctx = this.getContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(200, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.5);

    gainNode.gain.setValueAtTime(this.masterVolume * 0.5, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.5);
  }

  // Success/match sound
  success() {
    this.playTone(523.25, 0.1, 'sine'); // C5
    setTimeout(() => this.playTone(659.25, 0.1, 'sine'), 100); // E5
    setTimeout(() => this.playTone(783.99, 0.2, 'sine'), 200); // G5
  }

  // Error/wrong sound
  error() {
    this.playTone(200, 0.1, 'sawtooth', 0.5);
    setTimeout(() => this.playTone(150, 0.2, 'sawtooth', 0.5), 100);
  }

  // Click/tap sound
  click() {
    this.playTone(800, 0.05, 'square', 0.3);
  }

  // Coin/token collect sound
  collect() {
    this.playTone(1046.50, 0.1, 'sine'); // C6
    setTimeout(() => this.playTone(1318.51, 0.15, 'sine'), 80); // E6
  }

  // Game over sound
  gameOver() {
    this.playTone(392, 0.2, 'sawtooth', 0.6); // G4
    setTimeout(() => this.playTone(349.23, 0.2, 'sawtooth', 0.6), 200); // F4
    setTimeout(() => this.playTone(293.66, 0.2, 'sawtooth', 0.6), 400); // D4
    setTimeout(() => this.playTone(261.63, 0.4, 'sawtooth', 0.6), 600); // C4
  }

  // Victory sound
  victory() {
    this.playTone(523.25, 0.15, 'sine'); // C5
    setTimeout(() => this.playTone(659.25, 0.15, 'sine'), 150); // E5
    setTimeout(() => this.playTone(783.99, 0.15, 'sine'), 300); // G5
    setTimeout(() => this.playTone(1046.50, 0.3, 'sine'), 450); // C6
  }

  // Typing sound
  type() {
    this.playTone(600 + Math.random() * 200, 0.03, 'square', 0.2);
  }

  // Whoosh sound
  whoosh() {
    const ctx = this.getContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(1000, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.3);

    gainNode.gain.setValueAtTime(this.masterVolume * 0.4, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.3);
  }

  // Hit/impact sound
  hit() {
    const ctx = this.getContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sawtooth';
    oscillator.frequency.value = 100;

    gainNode.gain.setValueAtTime(this.masterVolume * 0.8, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.1);
  }

  // Combo sound (pitch increases with combo)
  combo(comboCount: number) {
    const baseFreq = 523.25; // C5
    const frequency = baseFreq * (1 + comboCount * 0.1);
    this.playTone(frequency, 0.1, 'sine', 0.5);
  }

  // Countdown tick
  tick() {
    this.playTone(880, 0.05, 'square', 0.3);
  }

  // Warning sound
  warning() {
    this.playTone(440, 0.1, 'triangle', 0.5);
    setTimeout(() => this.playTone(440, 0.1, 'triangle', 0.5), 150);
  }

  // Power-up sound
  powerUp() {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        this.playTone(400 + i * 100, 0.1, 'sine', 0.4);
      }, i * 50);
    }
  }

  // Reveal sound (for minesweeper/memory)
  reveal() {
    this.playTone(700, 0.08, 'sine', 0.3);
  }

  // Flag sound
  flag() {
    this.playTone(600, 0.1, 'triangle', 0.4);
  }

  // Explosion sound
  explosion() {
    const ctx = this.getContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(200, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.3);

    gainNode.gain.setValueAtTime(this.masterVolume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.3);
  }

  // Ambient spooky sounds
  ambientCreak() {
    const ctx = this.getContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(80, ctx.currentTime);
    oscillator.frequency.linearRampToValueAtTime(120, ctx.currentTime + 0.5);

    gainNode.gain.setValueAtTime(this.masterVolume * 0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.5);
  }

  // Door creak
  doorCreak() {
    this.playTone(150, 0.3, 'sawtooth', 0.4);
    setTimeout(() => this.playTone(180, 0.2, 'sawtooth', 0.3), 150);
  }

  // Button hover sound
  hover() {
    this.playTone(600, 0.05, 'sine', 0.2);
  }

  // Page transition whoosh
  pageTransition() {
    const ctx = this.getContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(800, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.4);

    gainNode.gain.setValueAtTime(this.masterVolume * 0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.4);
  }

  // Notification sound
  notification() {
    this.playTone(800, 0.1, 'sine', 0.4);
    setTimeout(() => this.playTone(1000, 0.15, 'sine', 0.4), 100);
  }

  // Eerie wind
  eerieWind() {
    const ctx = this.getContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(100, ctx.currentTime);
    oscillator.frequency.linearRampToValueAtTime(150, ctx.currentTime + 1);
    oscillator.frequency.linearRampToValueAtTime(80, ctx.currentTime + 2);

    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(this.masterVolume * 0.2, ctx.currentTime + 0.5);
    gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 2);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 2);
  }
}

export const gameSounds = new GameSounds();
