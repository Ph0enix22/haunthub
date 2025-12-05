# 🎃 HauntHub Enhanced Features Guide

## Overview

This guide covers the three major enhancement systems implemented in HauntHub:
1. **AI/ML Adaptive Learning** - Smart, personalized learning experiences
2. **Advanced Gamification** - Engaging progression and reward systems
3. **Enhanced Horror Atmosphere** - Immersive psychological horror elements

---

## 🧠 AI/ML Adaptive Learning System

### Features

#### 1. Adaptive Difficulty
- **Real-time Performance Analysis**: Tracks your last 20 attempts per room
- **Learning Rate Calculation**: Measures how fast you're improving using linear regression
- **Mastery Level**: 0-100 score indicating your expertise
- **Smart Recommendations**: Suggests optimal difficulty (easy/medium/hard/expert)

**How it works:**
```typescript
// The AI analyzes your performance
const adaptiveData = aiEngine.calculateAdaptiveDifficulty(userId, roomId, recentScores);

// Returns:
{
  performanceScore: 75,        // Your average score
  masteryLevel: 82,            // Overall mastery
  recommendedDifficulty: 'hard', // AI recommendation
  learningRate: 2.5,           // Improvement per attempt
  weakAreas: ['Time Management'],
  strongAreas: ['Quick Analysis']
}
```

#### 2. Personalized Hint System
- **Progressive Hints**: 3 levels of hints per challenge
- **Dynamic Pricing**: Hint costs scale with your mastery level
  - Beginners (< 40 mastery): 10-40 points
  - Intermediate (40-70): 30-120 points
  - Experts (> 70): 50-200 points

#### 3. Learning Path Generation
- **Skill Gap Analysis**: Identifies areas needing improvement
- **Smart Recommendations**: Suggests next 3 rooms based on your progress
- **Time Estimation**: Predicts time to mastery

#### 4. AI Insights
- **Performance Feedback**: Real-time insights on your progress
- **Actionable Recommendations**: Specific suggestions to improve
- **Trend Detection**: Identifies improvement or decline patterns

#### 5. Predictive Analytics
- **Success Rate Prediction**: Forecasts your performance
- **Burnout Detection**: Monitors session count and suggests breaks
- **Optimal Practice Time**: Analyzes when you perform best
- **Engagement Score**: Measures your overall activity level

### API Endpoints

```typescript
// Get adaptive difficulty
GET /api/aiml/adaptive-difficulty?roomId=phishing

// Submit performance data
POST /api/aiml/performance
{ roomId: 'phishing', score: 85 }

// Get personalized hints
GET /api/aiml/hints/:challengeId?difficulty=medium&userMastery=75

// Get learning path
GET /api/aiml/learning-path

// Get AI insights
GET /api/aiml/insights

// Get predictive analytics
GET /api/aiml/analytics
```

### Usage Example

```tsx
import AdaptiveDifficultyPanel from '../components/AdaptiveDifficultyPanel';

<AdaptiveDifficultyPanel
  userId={user.id}
  roomId="phishing"
  recentScores={[65, 70, 75, 80, 85]}
  onDifficultyChange={(difficulty) => {
    // Apply recommended difficulty
    setCurrentDifficulty(difficulty);
  }}
/>
```

---

## 🔥 Advanced Gamification System

### Features

#### 1. Streak System
- **Daily Streaks**: Login daily to maintain your streak
- **Multiplier Bonus**: Up to 3x points at 30-day streak
- **Grace Period**: 48-hour window to maintain streak
- **Milestone Rewards**:
  - 7 days: 700 points
  - 14 days: 1,400 points
  - 30 days: Flame Aura cosmetic
  - 60 days: 6,000 points
  - 100 days: Streak Master title
  - 365 days: Legendary rewards

#### 2. Boss Battle System
- **4 Unique Bosses**:
  - **Phishing Lord** (1,000 HP): Email-based attacks
  - **Malware King** (1,200 HP): Virus and ransomware attacks
  - **Crypto Demon** (1,500 HP): Encryption challenges
  - **Network Beast** (1,800 HP): DDoS and exploit attacks

- **Difficulty Modes**:
  - Normal: 1x health
  - Hard: 1.5x health
  - Nightmare: 2x health
  - Impossible: 3x health (future)

- **Attack System**:
  - Light Attack: 100 damage
  - Heavy Attack: 200 damage
  - Ultimate: 300 damage

- **Boss Mechanics**:
  - Multi-phase battles
  - Unique attack patterns
  - Counter hints for each attack
  - Epic rewards on victory

#### 3. Prestige System
- **Reset & Reward**: Reset progress for permanent bonuses
- **Prestige Levels**: Unlimited progression
- **Bonuses per Level**:
  - +10% XP boost
  - +0.1x point multiplier
  - +20% hint discount
  - Special abilities at level 5+

- **Cosmetic Rewards**:
  - Level 1: Prestige Badge
  - Level 3: Gold Aura
  - Level 5: Diamond Aura
  - Level 10: Cosmic Aura

#### 4. Power-Up System
- **5 Tactical Power-Ups**:
  
  | Power-Up | Duration | Cooldown | Charges | Effect |
  |----------|----------|----------|---------|--------|
  | Double Points | 60s | 300s | 3 | 2x points earned |
  | Time Freeze | 30s | 600s | 2 | Pause timers |
  | Hint Reveal | Instant | 180s | 5 | Free hint |
  | Shield | 45s | 400s | 2 | Protect from 1 mistake |
  | True Vision | 20s | 500s | 1 | Reveal answers |

#### 5. Combo System
- **Chain Successes**: Complete challenges quickly
- **Time Window**: 10 seconds between actions
- **Multiplier**: Up to 5x at 20 combo
- **Visual Feedback**: Real-time combo counter

#### 6. Seasonal Events
- **Limited-Time Challenges**: 2-week events
- **Exclusive Rewards**: Cosmetics, titles, badges
- **Event Leaderboard**: Compete globally
- **Current Event**: Haunted Halloween 2025
  - Complete 50 challenges
  - Defeat 3 boss battles
  - Maintain 14-day streak

### API Endpoints

```typescript
// Streak management
GET /api/gamification/streak
POST /api/gamification/streak

// Daily rewards
GET /api/gamification/daily-rewards

// Boss battles
POST /api/gamification/boss-battle/start
POST /api/gamification/boss-battle/:battleId/action

// Prestige
GET /api/gamification/prestige
POST /api/gamification/prestige

// Power-ups
GET /api/gamification/powerups

// Seasonal events
GET /api/gamification/seasonal-event
```

### Usage Examples

```tsx
// Streak System
import StreakSystem from '../components/StreakSystem';

<StreakSystem
  userId={user.id}
  lastActivity={user.lastActivity}
  currentStreak={user.streak}
/>

// Boss Battle
import BossBattleArena from '../components/BossBattleArena';

<BossBattleArena
  bossType="phishing_lord"
  difficulty="hard"
  onVictory={(rewards) => {
    // Award rewards
    addPoints(rewards);
  }}
  onDefeat={() => {
    // Handle defeat
    showRetryOption();
  }}
/>

// Power-Ups
import PowerUpBar from '../components/PowerUpBar';

<PowerUpBar
  onActivate={(powerUpId) => {
    // Apply power-up effect
    activatePowerUp(powerUpId);
  }}
/>
```

---

## 👻 Enhanced Horror Atmosphere System

### Features

#### 1. Dynamic Fear System
- **Fear Level**: 0-100 scale
- **Intensity Levels**:
  - Calm (0-25): Minimal effects
  - Tense (25-50): Ambient sounds, shadows
  - Anxious (50-75): Entities spawn, increased fog
  - Terrified (75-100): Full horror experience

- **Fear Triggers**:
  - Failures: +5 per mistake
  - Time: +1 per minute in room
  - Horror events: +10-30 based on intensity

#### 2. Haunting Entities
- **5 Entity Types**:
  
  | Entity | Type | Behavior | Threat Level | Message |
  |--------|------|----------|--------------|---------|
  | The Whisperer | Ghost | Whisperer | 3 | "I know your secrets..." |
  | Shadow Stalker | Shadow | Stalker | 5 | "You cannot escape..." |
  | The Glitch | Glitch | Corruptor | 7 | "R̴E̷A̷L̷I̷T̷Y̷ I̷S̷ B̷R̷E̷A̷K̷I̷N̷G̷" |
  | Void Entity | Void | Stalker | 9 | "The void hungers..." |
  | Cyber Demon | Demon | Jumper | 10 | "Your firewall cannot protect you..." |

- **Spawn Conditions**: Based on fear level
- **Dismissal**: Click to dismiss (reduces fear)

#### 3. Atmospheric Effects
- **Dynamic Lighting**: Dims as fear increases
- **Fog Density**: Increases with fear (0-100%)
- **Sound Intensity**: Ambient horror sounds
- **Glitch Effects**: Visual distortions at high fear
- **Temperature**: Drops to "freezing" at max fear
- **Time of Day**: Night increases all effects

#### 4. Horror Events
- **Event Types**:
  - **Ambient**: Whispers, creaks, distant sounds
  - **Environmental**: Flickering lights, temperature drops
  - **Psychological**: Shadows, paranoia triggers
  - **Jumpscare**: Sudden scares (high fear only)

- **Cooldown System**: Prevents event spam
- **Intensity Scaling**: More intense at higher fear

#### 5. Cursed Items
- **Rarity Tiers**: Common, Rare, Legendary, Cursed
- **Effect Types**:
  - Positive: Pure benefits
  - Negative: Pure drawbacks
  - Mixed: Risk/reward balance

- **Example Items**:
  - **Cursed Coin** (Common): 2x points, +fear
  - **Spectral Shield** (Rare): Protects from 1 mistake
  - **Void Crystal** (Legendary): Reveals answers, corrupts soul
  - **Necronomicon Page** (Cursed): Forbidden knowledge, terrible price

#### 6. Psychological Effects
- **Effect Types**:
  - **Paranoia**: Audio distortion, feeling watched
  - **Confusion**: Visual distortion, disorientation
  - **Dread**: Overwhelming sense of doom
  - **Madness**: Reality fractures (75+ fear only)

- **Duration**: 20-60 seconds
- **Severity**: 1-5 scale

### API Endpoints

```typescript
// Fear management
GET /api/horror/fear-level
POST /api/horror/fear-level

// Horror events
GET /api/horror/event?roomType=phishing&fearLevel=50

// Entity management
POST /api/horror/entity/spawn
GET /api/horror/entities
POST /api/horror/entity/:entityId/dismiss

// Atmosphere
GET /api/horror/atmosphere?fearLevel=75

// Cursed items
GET /api/horror/cursed-item?rarity=legendary

// Psychological effects
POST /api/horror/psychological-effect
```

### Usage Example

```tsx
import HorrorAtmosphere from '../components/HorrorAtmosphere';

<HorrorAtmosphere
  roomType="phishing"
  failureCount={3}
  timeInRoom={120}
  onFearChange={(level) => {
    // React to fear level changes
    if (level > 75) {
      showWarning('Terror level critical!');
    }
  }}
/>
```

---

## 🎮 Integration Guide

### Adding to Existing Rooms

```tsx
import { useState, useEffect } from 'react';
import AdaptiveDifficultyPanel from '../components/AdaptiveDifficultyPanel';
import StreakSystem from '../components/StreakSystem';
import PowerUpBar from '../components/PowerUpBar';
import HorrorAtmosphere from '../components/HorrorAtmosphere';
import { aimlAPI, gamificationAPI, horrorAPI } from '../services/api';

export default function YourRoom() {
  const [recentScores, setRecentScores] = useState<number[]>([]);
  const [failureCount, setFailureCount] = useState(0);
  const [timeInRoom, setTimeInRoom] = useState(0);

  // Track time in room
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeInRoom(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Submit performance after each challenge
  const handleChallengeComplete = async (score: number) => {
    setRecentScores(prev => [...prev, score]);
    await aimlAPI.submitPerformance('your-room-id', score);
    
    // Update streak
    await gamificationAPI.updateStreak();
  };

  return (
    <div>
      {/* AI Panel */}
      <AdaptiveDifficultyPanel
        userId={user.id}
        roomId="your-room-id"
        recentScores={recentScores}
      />

      {/* Streak Display */}
      <StreakSystem
        userId={user.id}
        lastActivity={user.lastActivity}
        currentStreak={user.streak}
      />

      {/* Power-Ups */}
      <PowerUpBar
        onActivate={(powerUpId) => {
          // Handle power-up activation
        }}
      />

      {/* Horror Atmosphere */}
      <HorrorAtmosphere
        roomType="your-room-id"
        failureCount={failureCount}
        timeInRoom={timeInRoom}
      />

      {/* Your room content */}
    </div>
  );
}
```

---

## 📊 Performance Considerations

### AI/ML System
- Performance history stored in memory (consider Redis for production)
- Calculations run client-side when possible
- API calls throttled to prevent spam

### Gamification System
- Streak data cached locally
- Boss battles use optimistic updates
- Power-up cooldowns managed client-side

### Horror System
- Atmospheric effects use CSS transforms (GPU-accelerated)
- Entity spawns limited by cooldowns
- Event generation throttled based on fear level

---

## 🚀 Demo Page

Visit `/enhanced-features` to see all systems in action:
- Interactive AI/ML demonstrations
- Live streak and boss battle examples
- Real-time horror atmosphere effects

---

## 🔧 Configuration

### Adjusting AI Sensitivity
```typescript
// In aiEngine.ts
const learningRate = this.calculateLearningRate(history);
// Adjust multiplier for faster/slower adaptation
const masteryLevel = Math.min(100, avgScore + learningRate * 10); // Change 10
```

### Modifying Streak Multipliers
```typescript
// In gamificationEngine.ts
multiplier = Math.min(3.0, 1.0 + (newStreak * 0.066)); // Adjust 0.066
```

### Tuning Horror Intensity
```typescript
// In horrorEngine.ts
const cooldown = Math.max(30, 120 - fearLevel); // Adjust min/max cooldown
```

---

## 📝 Future Enhancements

### AI/ML
- [ ] Machine learning model for difficulty prediction
- [ ] Natural language processing for hint generation
- [ ] Collaborative filtering for recommendations

### Gamification
- [ ] Guild system for team play
- [ ] Tournament mode
- [ ] Achievement trading system
- [ ] Custom boss creation

### Horror
- [ ] VR support for immersive horror
- [ ] Biometric integration (heart rate monitoring)
- [ ] Procedural horror generation
- [ ] Multiplayer horror experiences

---

## 🐛 Troubleshooting

### AI not adapting
- Check that performance data is being submitted
- Verify at least 3 scores are recorded
- Clear browser cache if stuck

### Streak not updating
- Ensure user is authenticated
- Check server time synchronization
- Verify API endpoint is accessible

### Horror effects not showing
- Check fear level is above threshold
- Verify browser supports CSS transforms
- Disable if performance issues occur

---

## 📚 Additional Resources

- [AI/ML Engine Source](src/services/aiEngine.ts)
- [Gamification Engine Source](src/services/gamificationEngine.ts)
- [Horror Engine Source](src/services/horrorEngine.ts)
- [Type Definitions](src/types/)
- [API Routes](server/routes/)

---

**Built with 💀 for HauntHub - Where Security Training Meets Horror**
