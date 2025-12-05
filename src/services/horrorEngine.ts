// Horror Atmosphere Engine
import type { 
  FearLevel, HorrorEvent, CursedItem, HauntingEntity, 
  AtmosphericState, PsychologicalEffect 
} from '../types/horror';

class HorrorEngine {
  private fearLevel: number = 0;
  private lastHorrorEvent: Date = new Date();
  private activeEntities: HauntingEntity[] = [];

  // Fear Level Management
  updateFearLevel(action: 'increase' | 'decrease', amount: number): FearLevel {
    if (action === 'increase') {
      this.fearLevel = Math.min(100, this.fearLevel + amount);
    } else {
      this.fearLevel = Math.max(0, this.fearLevel - amount);
    }

    let intensity: 'calm' | 'tense' | 'anxious' | 'terrified';
    if (this.fearLevel < 25) intensity = 'calm';
    else if (this.fearLevel < 50) intensity = 'tense';
    else if (this.fearLevel < 75) intensity = 'anxious';
    else intensity = 'terrified';

    return {
      current: this.fearLevel,
      threshold: 75,
      intensity,
      lastTrigger: this.lastHorrorEvent,
    };
  }

  // Horror Event Generation
  generateHorrorEvent(fearLevel: number, roomType: string): HorrorEvent | null {
    const now = new Date();
    const timeSinceLastEvent = (now.getTime() - this.lastHorrorEvent.getTime()) / 1000;
    
    // Cooldown based on fear level (higher fear = more frequent events)
    const cooldown = Math.max(30, 120 - fearLevel);
    
    if (timeSinceLastEvent < cooldown) {
      return null;
    }

    const events = this.getHorrorEventsForRoom(roomType, fearLevel);
    const selectedEvent = events[Math.floor(Math.random() * events.length)];
    
    this.lastHorrorEvent = now;
    return selectedEvent;
  }

  private getHorrorEventsForRoom(roomType: string, fearLevel: number): HorrorEvent[] {
    const baseEvents: HorrorEvent[] = [
      {
        id: 'whisper_1',
        type: 'ambient',
        intensity: 3,
        trigger: 'time',
        cooldown: 60,
        description: 'Distant whispers echo through the room...',
      },
      {
        id: 'flicker_1',
        type: 'environmental',
        intensity: 2,
        trigger: 'random',
        cooldown: 45,
        description: 'The lights flicker ominously...',
      },
      {
        id: 'shadow_1',
        type: 'psychological',
        intensity: 5,
        trigger: 'action',
        cooldown: 90,
        description: 'A shadow moves in your peripheral vision...',
      },
    ];

    // Add intense events at high fear levels
    if (fearLevel > 50) {
      baseEvents.push({
        id: 'jumpscare_1',
        type: 'jumpscare',
        intensity: 8,
        trigger: 'failure',
        cooldown: 120,
        description: 'Something lunges from the darkness!',
      });
    }

    if (fearLevel > 75) {
      baseEvents.push({
        id: 'entity_spawn',
        type: 'psychological',
        intensity: 9,
        trigger: 'time',
        cooldown: 180,
        description: 'You feel a malevolent presence watching you...',
      });
    }

    return baseEvents;
  }

  // Cursed Items System
  generateCursedItem(rarity: 'common' | 'rare' | 'legendary' | 'cursed'): CursedItem {
    const items = {
      common: [
        {
          name: 'Cursed Coin',
          description: 'Doubles points but increases fear',
          effect: 'mixed' as const,
          duration: 60,
          visualEffect: 'dark_glow',
        },
        {
          name: 'Haunted Hourglass',
          description: 'Slows time but drains health',
          effect: 'mixed' as const,
          duration: 45,
          visualEffect: 'time_distortion',
        },
      ],
      rare: [
        {
          name: 'Spectral Shield',
          description: 'Protects from one mistake',
          effect: 'positive' as const,
          duration: 120,
          visualEffect: 'ghost_shield',
        },
        {
          name: 'Demon\'s Bargain',
          description: 'Triple points but summons entity',
          effect: 'mixed' as const,
          duration: 90,
          visualEffect: 'demonic_aura',
        },
      ],
      legendary: [
        {
          name: 'Void Crystal',
          description: 'Reveals all answers but corrupts your soul',
          effect: 'mixed' as const,
          duration: 30,
          visualEffect: 'void_energy',
        },
        {
          name: 'Angel\'s Blessing',
          description: 'Perfect protection and bonus points',
          effect: 'positive' as const,
          duration: 60,
          visualEffect: 'holy_light',
        },
      ],
      cursed: [
        {
          name: 'The Watcher\'s Eye',
          description: 'See everything, but IT sees you too',
          effect: 'mixed' as const,
          duration: 120,
          visualEffect: 'eye_glow',
        },
        {
          name: 'Necronomicon Page',
          description: 'Forbidden knowledge at a terrible price',
          effect: 'negative' as const,
          duration: 180,
          visualEffect: 'dark_runes',
        },
      ],
    };

    const itemList = items[rarity];
    const selected = itemList[Math.floor(Math.random() * itemList.length)];

    return {
      id: `cursed-${Date.now()}`,
      ...selected,
      rarity,
    };
  }

  // Haunting Entity System
  spawnEntity(fearLevel: number): HauntingEntity {
    const entities = [
      {
        name: 'The Whisperer',
        type: 'ghost' as const,
        behavior: 'whisperer' as const,
        threatLevel: 3,
        message: 'I know your secrets...',
      },
      {
        name: 'Shadow Stalker',
        type: 'shadow' as const,
        behavior: 'stalker' as const,
        threatLevel: 5,
        message: 'You cannot escape...',
      },
      {
        name: 'The Glitch',
        type: 'glitch' as const,
        behavior: 'corruptor' as const,
        threatLevel: 7,
        message: 'R̴̢̛̰̈́E̷̡̛̱̿A̷̧̛̰̿L̷̢̛̰̿I̷̡̛̱̿T̷̢̛̰̿Y̷̡̛̱̿ ̷̢̛̰̿I̷̡̛̱̿S̷̢̛̰̿ ̷̡̛̱̿B̷̢̛̰̿Ṟ̷̡̛̿Ḛ̷̢̛̿A̷̡̛̱̿K̷̢̛̰̿I̷̡̛̱̿N̷̢̛̰̿G̷̡̛̱̿',
      },
      {
        name: 'Void Entity',
        type: 'void' as const,
        behavior: 'stalker' as const,
        threatLevel: 9,
        message: 'The void hungers...',
      },
      {
        name: 'Cyber Demon',
        type: 'demon' as const,
        behavior: 'jumper' as const,
        threatLevel: 10,
        message: 'Your firewall cannot protect you here...',
      },
    ];

    // Higher fear = more dangerous entities
    const availableEntities = entities.filter(e => e.threatLevel <= (fearLevel / 10) + 3);
    const selected = availableEntities[Math.floor(Math.random() * availableEntities.length)] || entities[0];

    const entity: HauntingEntity = {
      id: `entity-${Date.now()}`,
      ...selected,
      active: true,
      lastSeen: new Date(),
    };

    this.activeEntities.push(entity);
    return entity;
  }

  getActiveEntities(): HauntingEntity[] {
    return this.activeEntities.filter(e => e.active);
  }

  dismissEntity(entityId: string): void {
    const entity = this.activeEntities.find(e => e.id === entityId);
    if (entity) {
      entity.active = false;
    }
  }

  // Atmospheric State Management
  calculateAtmosphericState(fearLevel: number, timeOfDay: number): AtmosphericState {
    // Base values
    let lighting = 100 - fearLevel;
    let fogDensity = fearLevel * 0.8;
    let soundIntensity = fearLevel * 0.6;
    let glitchLevel = Math.max(0, fearLevel - 50);
    let paranormalActivity = fearLevel;

    // Time of day affects atmosphere (night is scarier)
    if (timeOfDay >= 20 || timeOfDay <= 6) {
      lighting -= 20;
      fogDensity += 15;
      paranormalActivity += 10;
    }

    // Temperature based on fear
    let temperature: 'freezing' | 'cold' | 'normal' | 'warm';
    if (fearLevel > 75) temperature = 'freezing';
    else if (fearLevel > 50) temperature = 'cold';
    else if (fearLevel > 25) temperature = 'normal';
    else temperature = 'warm';

    return {
      lighting: Math.max(0, Math.min(100, lighting)),
      fogDensity: Math.max(0, Math.min(100, fogDensity)),
      soundIntensity: Math.max(0, Math.min(100, soundIntensity)),
      glitchLevel: Math.max(0, Math.min(100, glitchLevel)),
      temperature,
      paranormalActivity: Math.max(0, Math.min(100, paranormalActivity)),
    };
  }

  // Psychological Effects
  applyPsychologicalEffect(fearLevel: number, failureCount: number): PsychologicalEffect | null {
    if (fearLevel < 40 && failureCount < 3) {
      return null;
    }

    const effects: PsychologicalEffect[] = [
      {
        type: 'paranoia',
        severity: Math.min(5, Math.floor(fearLevel / 20)),
        duration: 30,
        visualDistortion: false,
        audioDistortion: true,
        description: 'You feel like something is watching you...',
      },
      {
        type: 'confusion',
        severity: Math.min(5, Math.floor(failureCount / 2)),
        duration: 20,
        visualDistortion: true,
        audioDistortion: false,
        description: 'The room seems to shift and change...',
      },
      {
        type: 'dread',
        severity: Math.min(5, Math.floor(fearLevel / 15)),
        duration: 45,
        visualDistortion: false,
        audioDistortion: true,
        description: 'An overwhelming sense of dread washes over you...',
      },
    ];

    if (fearLevel > 75) {
      effects.push({
        type: 'madness',
        severity: 5,
        duration: 60,
        visualDistortion: true,
        audioDistortion: true,
        description: 'Reality itself seems to fracture around you...',
      });
    }

    return effects[Math.floor(Math.random() * effects.length)];
  }

  // Horror Intensity Calculator
  calculateHorrorIntensity(
    fearLevel: number,
    activeEntities: number,
    failureCount: number,
    timeInRoom: number
  ): number {
    let intensity = fearLevel;
    
    // More entities = more horror
    intensity += activeEntities * 10;
    
    // Failures increase horror
    intensity += failureCount * 5;
    
    // Time in room increases horror (max at 10 minutes)
    const timeBonus = Math.min(20, (timeInRoom / 60) * 2);
    intensity += timeBonus;

    return Math.min(100, intensity);
  }

  // Reset horror state (for new room or break)
  reset(): void {
    this.fearLevel = 0;
    this.lastHorrorEvent = new Date();
    this.activeEntities = [];
  }
}

export const horrorEngine = new HorrorEngine();
