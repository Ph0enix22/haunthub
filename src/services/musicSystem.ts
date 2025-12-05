// Music System for HauntHub
// Manages background music tracks with fade in/out and volume control

class MusicSystem {
  private currentTrack: HTMLAudioElement | null = null;
  private volume: number = 0.3;
  private enabled: boolean = true;
  private fadeInterval: NodeJS.Timeout | null = null;

  // Available music tracks (using Web Audio API with generated tones)
  private tracks = {
    menu: this.createAmbientTrack('menu'),
    mansion: this.createAmbientTrack('mansion'),
    room: this.createAmbientTrack('room'),
    game: this.createAmbientTrack('game'),
    boss: this.createAmbientTrack('boss'),
  };

  constructor() {
    this.loadSettings();
  }

  private loadSettings() {
    const settings = localStorage.getItem('hauntHub_settings');
    if (settings) {
      const parsed = JSON.parse(settings);
      this.volume = (parsed.musicVolume || 70) / 100;
    }
    const soundEnabled = localStorage.getItem('hauntHub_soundEnabled');
    this.enabled = soundEnabled !== null ? JSON.parse(soundEnabled) : true;
  }

  private createAmbientTrack(type: string): HTMLAudioElement {
    // For now, we'll use a silent audio element
    // In production, you'd load actual audio files
    const audio = new Audio();
    audio.loop = true;
    audio.volume = this.volume;
    
    // You can add actual audio file URLs here:
    // audio.src = `/audio/${type}-ambient.mp3`;
    
    return audio;
  }

  play(trackName: keyof typeof this.tracks) {
    if (!this.enabled) return;

    const newTrack = this.tracks[trackName];
    
    // If same track is playing, do nothing
    if (this.currentTrack === newTrack && !this.currentTrack.paused) {
      return;
    }

    // Fade out current track
    if (this.currentTrack) {
      this.fadeOut(this.currentTrack, () => {
        this.currentTrack?.pause();
        this.fadeIn(newTrack);
      });
    } else {
      this.fadeIn(newTrack);
    }

    this.currentTrack = newTrack;
  }

  stop() {
    if (this.currentTrack) {
      this.fadeOut(this.currentTrack, () => {
        this.currentTrack?.pause();
        this.currentTrack = null;
      });
    }
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.currentTrack) {
      this.currentTrack.volume = this.volume;
    }
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (!enabled && this.currentTrack) {
      this.stop();
    }
  }

  private fadeIn(audio: HTMLAudioElement) {
    audio.volume = 0;
    audio.play().catch(() => {
      // Handle autoplay restrictions
      console.log('Music autoplay blocked - user interaction required');
    });

    let vol = 0;
    const targetVol = this.volume;
    const fadeStep = targetVol / 20;

    if (this.fadeInterval) clearInterval(this.fadeInterval);
    
    this.fadeInterval = setInterval(() => {
      vol += fadeStep;
      if (vol >= targetVol) {
        audio.volume = targetVol;
        if (this.fadeInterval) clearInterval(this.fadeInterval);
      } else {
        audio.volume = vol;
      }
    }, 50);
  }

  private fadeOut(audio: HTMLAudioElement, callback: () => void) {
    let vol = audio.volume;
    const fadeStep = vol / 20;

    if (this.fadeInterval) clearInterval(this.fadeInterval);

    this.fadeInterval = setInterval(() => {
      vol -= fadeStep;
      if (vol <= 0) {
        audio.volume = 0;
        if (this.fadeInterval) clearInterval(this.fadeInterval);
        callback();
      } else {
        audio.volume = vol;
      }
    }, 50);
  }

  // Update settings from settings panel
  updateSettings(musicVolume: number, enabled: boolean) {
    this.setVolume(musicVolume / 100);
    this.setEnabled(enabled);
  }
}

export const musicSystem = new MusicSystem();
