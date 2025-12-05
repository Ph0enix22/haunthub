// Enhanced Horror System Types

export interface FearLevel {
  current: number; // 0-100
  threshold: number;
  intensity: 'calm' | 'tense' | 'anxious' | 'terrified';
  lastTrigger?: Date;
}

export interface HorrorEvent {
  id: string;
  type: 'ambient' | 'jumpscare' | 'psychological' | 'environmental';
  intensity: number; // 1-10
  trigger: 'time' | 'action' | 'failure' | 'random';
  cooldown: number; // seconds
  description: string;
}

export interface CursedItem {
  id: string;
  name: string;
  description: string;
  effect: 'positive' | 'negative' | 'mixed';
  duration: number; // seconds
  rarity: 'common' | 'rare' | 'legendary' | 'cursed';
  visualEffect: string;
}

export interface HauntingEntity {
  id: string;
  name: string;
  type: 'ghost' | 'demon' | 'shadow' | 'glitch' | 'void';
  behavior: 'stalker' | 'jumper' | 'whisperer' | 'corruptor';
  threatLevel: number; // 1-10
  active: boolean;
  lastSeen?: Date;
  message?: string;
}

export interface AtmosphericState {
  lighting: number; // 0-100 (0 = pitch black)
  fogDensity: number; // 0-100
  soundIntensity: number; // 0-100
  glitchLevel: number; // 0-100
  temperature: 'freezing' | 'cold' | 'normal' | 'warm';
  paranormalActivity: number; // 0-100
}

export interface PsychologicalEffect {
  type: 'paranoia' | 'confusion' | 'dread' | 'isolation' | 'madness';
  severity: number; // 1-5
  duration: number; // seconds
  visualDistortion: boolean;
  audioDistortion: boolean;
  description: string;
}
