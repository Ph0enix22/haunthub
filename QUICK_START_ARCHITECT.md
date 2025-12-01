# 🚀 Quick Start Guide - HauntHub Architect

## What Just Happened?

You now have a **production-grade game state architecture** for HauntHub. Think of it as the nervous system of your haunted mansion - everything connects through it.

---

## 🎯 Core Concepts (5-Minute Primer)

### 1. The Game Store (Brain)
```typescript
import { useGameStore } from './store/gameStore';

// In any component:
const { stats, currentRoom, enterRoom, addSoulPoints } = useGameStore();
```

**What it tracks:**
- Where the player is
- How many soul points they have
- Which rooms are unlocked
- Challenge completion status
- Real-time session data

**Why it's fast:** Zustand only re-renders components that use changed data.

---

### 2. Room System (Map)
```typescript
import { ROOM_CONFIGS } from './store/roomConfig';

// Get room info:
const phishingRoom = ROOM_CONFIGS['phishing-parlor'];
console.log(phishingRoom.name); // "🎣 Phishing Parlor"
```

**10 Rooms Total:**
- Entrance (hub)
- 3 Beginner/Intermediate rooms
- 6 Advanced/Expert rooms

**Unlock Logic:** Automatic validation based on level, soul points, and completed rooms.

---

### 3. Challenge Types (Puzzles)
```typescript
import { Challenge } from './types/challenges';

// TypeScript knows exactly what each challenge contains:
if (challenge.type === 'phishing-detection') {
  // Access challenge.email
}
```

**9 Challenge Types:** Each with unique data structure and UI.

---

### 4. Hooks (Shortcuts)
```typescript
import { useChallenge } from './hooks/useChallenge';

const { challenge, submit, getHint, loading } = useChallenge('challenge-123');
```

**Does everything:** Loading, submission, hints, time tracking, state updates.

---

## 🎨 Using the Components

### GameHUD (Always Visible)
```tsx
import { GameHUD } from './components/Dashboard/GameHUD';

function App() {
  return (
    <>
      <GameHUD /> {/* Floats at top */}
      {/* Your content */}
    </>
  );
}
```

**Shows:** Soul points, level, XP, streak, accuracy, time.

---

### RoomNavigator (Room Selection)
```tsx
import { RoomNavigator } from './components/Mansion/RoomNavigator';

function Dashboard() {
  const navigate = useNavigate();
  
  return (
    <RoomNavigator 
      onRoomSelect={(roomId) => navigate(`/room/${roomId}`)} 
    />
  );
}
```

**Shows:** All rooms with lock status, progress, rewards.

---

### ChallengeRenderer (Dynamic UI)
```tsx
import { ChallengeRenderer } from './components/Challenges/ChallengeRenderer';
import { useChallenge } from './hooks/useChallenge';

function ChallengePage({ challengeId }) {
  const { challenge, submit, submitting } = useChallenge(challengeId);
  
  if (!challenge) return <LoadingScreen />;
  
  return (
    <ChallengeRenderer 
      challenge={challenge}
      onSubmit={submit}
      submitting={submitting}
    />
  );
}
```

**Automatically renders:** Correct UI based on challenge type.

---

## 🔥 Common Patterns

### Pattern 1: Check if Room is Unlocked
```typescript
const { rooms, stats } = useGameStore();
const roomState = rooms['crypto-vault'];

if (roomState.unlocked) {
  // Show room content
} else {
  // Show lock screen
}
```

---

### Pattern 2: Award Soul Points
```typescript
const { addSoulPoints, incrementStreak } = useGameStore();

function onChallengeComplete(score: number) {
  addSoulPoints(score);
  incrementStreak();
}
```

---

### Pattern 3: Navigate to Room
```typescript
const { enterRoom } = useGameStore();

function goToPhishingParlor() {
  enterRoom('phishing-parlor'); // Updates state
  navigate('/room/phishing-parlor'); // Updates route
}
```

---

### Pattern 4: Get Room Progress
```typescript
const { rooms } = useGameStore();
const phishingRoom = rooms['phishing-parlor'];

console.log(`${phishingRoom.completionPercentage}% complete`);
console.log(`${phishingRoom.challenges.length} challenges`);
```

---

## 🛠️ Extending the System

### Add a New Challenge Type
1. Add type to `src/types/challenges.ts`
2. Create UI component in `src/components/Challenges/`
3. Add case to `ChallengeRenderer.tsx`
4. Backend creates challenges of that type

### Add a New Room
1. Add room ID to `RoomId` type in `gameStore.ts`
2. Add config to `ROOM_CONFIGS` in `roomConfig.ts`
3. Add to `initialRooms` in `gameStore.ts`
4. Create challenges for that room

### Add a New Stat
1. Add to `PlayerStats` interface in `gameStore.ts`
2. Add to `initialStats`
3. Create action to update it
4. Display in `GameHUD.tsx`

---

## 🐛 Debugging Tips

### State Not Updating?
```typescript
// Check if you're calling the action:
const { addSoulPoints } = useGameStore();
addSoulPoints(100); // ✅ Correct

// Not this:
const { stats } = useGameStore();
stats.soulPoints += 100; // ❌ Won't work (immutable)
```

### Component Not Re-rendering?
```typescript
// Make sure you're destructuring what you need:
const { stats } = useGameStore(); // ✅ Re-renders when stats change

// Not this:
const store = useGameStore(); // ❌ Re-renders on ANY change
```

### Challenge Not Loading?
```typescript
// Check the hook:
const { challenge, loading, error } = useChallenge(challengeId);

if (loading) return <div>Loading...</div>;
if (error) return <div>Error: {error}</div>;
if (!challenge) return <div>Not found</div>;
```

---

## 📚 File Reference

| File | Purpose | Import From |
|------|---------|-------------|
| `gameStore.ts` | State management | `./store/gameStore` |
| `roomConfig.ts` | Room metadata | `./store/roomConfig` |
| `challenges.ts` | Type definitions | `./types/challenges` |
| `useChallenge.ts` | Challenge hook | `./hooks/useChallenge` |
| `challengeService.ts` | API calls | `./services/challengeService` |
| `GameHUD.tsx` | Stats overlay | `./components/Dashboard/GameHUD` |
| `RoomNavigator.tsx` | Room grid | `./components/Mansion/RoomNavigator` |
| `ChallengeRenderer.tsx` | Challenge router | `./components/Challenges/ChallengeRenderer` |

---

## 🎯 Next Actions

### For Backend Development:
1. Read `PHASE_A_COMPLETE.md` for architecture overview
2. Create API endpoints that match `challengeService.ts`
3. Implement challenge validation logic
4. Set up PostgreSQL schema

### For UI Development (Lovable):
1. Read `LOVABLE_INTEGRATION_MANIFEST.md`
2. Import `GameHUD.tsx` and enhance visuals
3. Import `RoomNavigator.tsx` and add 3D effects
4. Polish `PhishingChallengeUI.tsx`

### For Testing:
1. Mock the API responses in `challengeService.ts`
2. Test state updates with `useGameStore`
3. Verify room unlock logic
4. Test challenge submission flow

---

## 💡 Pro Tips

1. **Always use the hooks** - Don't call services directly
2. **Trust the types** - TypeScript will catch errors
3. **Check the store first** - Data might already be there
4. **Use React DevTools** - Inspect Zustand state
5. **Read the manifests** - All decisions are documented

---

## 🆘 Need Help?

- **Architecture questions:** Read `ARCHITECTURE_MANIFEST.md`
- **Lovable integration:** Read `LOVABLE_INTEGRATION_MANIFEST.md`
- **Phase status:** Read `PHASE_A_COMPLETE.md`
- **API structure:** Check `src/services/challengeService.ts`

---

**You're ready to build. Let's make this haunted mansion legendary. 👻🔥**
