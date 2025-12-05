# 🚀 Quick Start: Enhanced Features

## Get Started in 3 Minutes

### 1. Start the Application

```bash
# Terminal 1 - Start Backend
cd server
npm install
npm start

# Terminal 2 - Start Frontend  
npm install
npm run dev
```

### 2. Access the Demo

Open your browser and navigate to:
```
http://localhost:5173/enhanced-features
```

Or login first and then visit the enhanced features page.

### 3. Explore Each System

#### 🧠 AI/ML Adaptive Learning
Click the **AI/ML Adaptive Learning** card to see:
- Real-time performance analysis
- Adaptive difficulty recommendations
- Learning rate tracking
- Personalized insights
- Mastery level progression

**Try it:** The demo shows sample scores [65, 70, 75, 80, 85] - notice how the AI recommends "HARD" difficulty based on the improving trend!

#### 🔥 Advanced Gamification
Click the **Advanced Gamification** card to see:
- 7-day streak with flame animation
- Milestone rewards (7, 14, 30+ days)
- Streak multiplier (up to 3x)
- Boss battle button
- Power-up bar at the bottom

**Try it:** 
- Click "Challenge a Boss Battle" to fight the Phishing Lord
- Use Light/Heavy/Ultimate attacks
- Watch the boss health bar decrease
- Try to defeat the boss!

#### 👻 Enhanced Horror
Click the **Enhanced Horror** card to see:
- Fear meter (top-left corner)
- Dynamic atmospheric effects
- Fog and lighting changes
- Horror event notifications
- Entity spawning (at high fear)

**Try it:** Watch as the fear level increases over time, triggering atmospheric changes and horror events!

---

## 🎮 Integration Example

Want to add these features to an existing room? Here's how:

```tsx
import { useState, useEffect } from 'react';
import AdaptiveDifficultyPanel from '../components/AdaptiveDifficultyPanel';
import StreakSystem from '../components/StreakSystem';
import PowerUpBar from '../components/PowerUpBar';
import HorrorAtmosphere from '../components/HorrorAtmosphere';

export default function YourRoom() {
  const [recentScores, setRecentScores] = useState<number[]>([]);
  const [failureCount, setFailureCount] = useState(0);
  const [timeInRoom, setTimeInRoom] = useState(0);

  // Track time
  useEffect(() => {
    const timer = setInterval(() => setTimeInRoom(t => t + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* AI Panel - Top Right */}
      <AdaptiveDifficultyPanel
        userId="user-123"
        roomId="your-room"
        recentScores={recentScores}
        onDifficultyChange={(diff) => console.log('New difficulty:', diff)}
      />

      {/* Streak - Sidebar */}
      <StreakSystem
        userId="user-123"
        lastActivity={new Date()}
        currentStreak={7}
      />

      {/* Power-Ups - Bottom Center */}
      <PowerUpBar
        onActivate={(id) => console.log('Activated:', id)}
      />

      {/* Horror - Overlay */}
      <HorrorAtmosphere
        roomType="your-room"
        failureCount={failureCount}
        timeInRoom={timeInRoom}
        onFearChange={(level) => console.log('Fear:', level)}
      />

      {/* Your room content here */}
    </div>
  );
}
```

---

## 🎯 Key Features at a Glance

### AI/ML System
- **Adaptive Difficulty**: Automatically adjusts based on performance
- **Learning Rate**: Tracks improvement speed (linear regression)
- **Personalized Hints**: Cost scales with skill level
- **AI Insights**: Real-time feedback and recommendations
- **Predictive Analytics**: Burnout detection, optimal practice times

### Gamification System
- **Streaks**: Up to 3x multiplier at 30 days
- **Boss Battles**: 4 unique bosses with special attacks
- **Prestige**: Reset for permanent bonuses
- **Power-Ups**: 5 tactical abilities with cooldowns
- **Seasonal Events**: Limited-time challenges

### Horror System
- **Fear Levels**: 4 intensity stages (calm → terrified)
- **Entities**: 5 haunting creatures with unique behaviors
- **Atmosphere**: Dynamic lighting, fog, glitch effects
- **Events**: Ambient, psychological, and jumpscare triggers
- **Cursed Items**: Risk/reward mechanics

---

## 📱 API Quick Reference

### AI/ML Endpoints
```typescript
GET  /api/aiml/adaptive-difficulty?roomId=phishing
POST /api/aiml/performance { roomId, score }
GET  /api/aiml/hints/:challengeId
GET  /api/aiml/learning-path
GET  /api/aiml/insights
GET  /api/aiml/analytics
```

### Gamification Endpoints
```typescript
GET  /api/gamification/streak
POST /api/gamification/streak
GET  /api/gamification/daily-rewards
POST /api/gamification/boss-battle/start
POST /api/gamification/boss-battle/:id/action
GET  /api/gamification/prestige
POST /api/gamification/prestige
GET  /api/gamification/powerups
GET  /api/gamification/seasonal-event
```

### Horror Endpoints
```typescript
GET  /api/horror/fear-level
POST /api/horror/fear-level { action, amount }
GET  /api/horror/event?roomType=phishing&fearLevel=50
POST /api/horror/entity/spawn { fearLevel }
GET  /api/horror/entities
POST /api/horror/entity/:id/dismiss
GET  /api/horror/atmosphere?fearLevel=75
GET  /api/horror/cursed-item?rarity=legendary
POST /api/horror/psychological-effect { fearLevel, failureCount }
```

---

## 🎨 Customization Tips

### Adjust AI Sensitivity
Edit `src/services/aiEngine.ts`:
```typescript
// Line ~50: Change learning rate multiplier
const masteryLevel = Math.min(100, avgScore + learningRate * 10); // Adjust 10
```

### Modify Streak Rewards
Edit `src/services/gamificationEngine.ts`:
```typescript
// Line ~30: Change multiplier rate
multiplier = Math.min(3.0, 1.0 + (newStreak * 0.066)); // Adjust 0.066
```

### Tune Horror Intensity
Edit `src/services/horrorEngine.ts`:
```typescript
// Line ~40: Adjust event cooldown
const cooldown = Math.max(30, 120 - fearLevel); // Change min/max
```

---

## 🐛 Troubleshooting

### Components Not Showing?
- Check that you're logged in (most features require auth)
- Verify the route is correct: `/enhanced-features`
- Check browser console for errors

### API Errors?
- Ensure backend is running on port 3000
- Check CORS settings in `server/index.js`
- Verify JWT token in localStorage

### Performance Issues?
- Reduce atmospheric effects in `HorrorAtmosphere`
- Disable animations in browser dev tools
- Check for memory leaks in React DevTools

---

## 📚 Learn More

- **Full Documentation**: See `ENHANCED_FEATURES_GUIDE.md`
- **Implementation Details**: See `AIML_HORROR_GAMIFICATION_COMPLETE.md`
- **Type Definitions**: Check `src/types/aiml.ts`, `gamification.ts`, `horror.ts`
- **Engine Logic**: Review `src/services/aiEngine.ts`, `gamificationEngine.ts`, `horrorEngine.ts`

---

## 🎉 What's Next?

1. **Test the Demo**: Explore all three systems
2. **Integrate**: Add to your favorite rooms
3. **Customize**: Adjust parameters to your liking
4. **Extend**: Add new bosses, entities, or power-ups
5. **Share**: Show off your enhanced HauntHub!

---

**Happy Haunting! 👻**

*Built with AI, Gamification, and Horror for the ultimate cybersecurity training experience.*
