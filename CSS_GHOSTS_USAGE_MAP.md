# 🎨 CSS GHOSTS USAGE MAP

## 📍 Where CSS-Created Ghosts Are Used

All CSS-created horror entities are used in **`src/components/JumpscareSystem.tsx`** within the jumpscare animation system.

---

## 🎬 Entity Usage Breakdown

### Entity 0: RingGirl 👧
**File:** `src/components/HorrorImages.tsx` (Line ~7)
**Used in:** `src/components/JumpscareSystem.tsx` (Line ~378)

```typescript
{horrorEntity === 0 && ( // THE RING - Crawling girl
  <motion.div
    initial={{ y: 1000, opacity: 0 }}
    animate={{ 
      y: [1000, 200],
      opacity: [0, 1, 1, 0],
      scale: [0.5, 1.2, 1.5]
    }}
  >
    <RingGirl />  // ← CSS GHOST USED HERE
  </motion.div>
)}
```

**Trigger:** Random 10% chance on any wrong answer
**Animation:** Crawls up from bottom of screen

---

### Entity 1: GrudgeGhost 👻
**File:** `src/components/HorrorImages.tsx` (Line ~40)
**Used in:** `src/components/JumpscareSystem.tsx` (Line ~401)

```typescript
{horrorEntity === 1 && ( // THE GRUDGE - Twitching ghost
  <motion.div
    initial={{ x: -500, y: 0, opacity: 0 }}
    animate={{ 
      x: [-500, 100, 100, 100],
      y: [0, 0, -10, 0, -10, 0],
      rotate: [0, -5, 5, -5, 5, 0]
    }}
  >
    <motion.div animate={{ opacity: [0, 1, 0] }}>
      <GrudgeGhost />  // ← CSS GHOST USED HERE
    </motion.div>
  </motion.div>
)}
```

**Trigger:** Random 10% chance on any wrong answer
**Animation:** Slides in from left, twitches, flickers

---

### Entity 2: Pennywise 🤡
**File:** `src/components/HorrorImages.tsx` (Line ~70)
**Used in:** `src/components/JumpscareSystem.tsx` (Line ~425)

```typescript
{horrorEntity === 2 && ( // IT - Pennywise clown
  <motion.div
    initial={{ scale: 0, opacity: 0, y: -500 }}
    animate={{ 
      scale: [0, 2, 1.8],
      y: [-500, 100, 100, -500],
      rotate: [0, 10, -10, 10, -10, 0]
    }}
  >
    <motion.div animate={{ scale: [1, 1.1, 1] }}>
      <Pennywise />  // ← CSS GHOST USED HERE
    </motion.div>
  </motion.div>
)}
```

**Trigger:** Random 10% chance on any wrong answer
**Animation:** Drops from above, shakes, disappears

---

### Entity 3: ExorcistFace 😱
**File:** `src/components/HorrorImages.tsx` (Line ~130)
**Used in:** `src/components/JumpscareSystem.tsx` (Line ~448)

```typescript
{horrorEntity === 3 && ( // THE EXORCIST - Possessed face
  <motion.div
    initial={{ scale: 0, opacity: 0, rotate: 0 }}
    animate={{ 
      scale: [0, 2, 1.8],
      rotate: [0, 180, 360, 540]
    }}
  >
    <motion.div animate={{ opacity: [0, 1, 0] }}>
      <ExorcistFace />  // ← CSS GHOST USED HERE
    </motion.div>
  </motion.div>
)}
```

**Trigger:** Random 10% chance on any wrong answer
**Animation:** Spins 540° while growing, flickers

---

### Entity 4: RedDemon 😈
**File:** `src/components/HorrorImages.tsx` (Line ~180)
**Used in:** `src/components/JumpscareSystem.tsx` (Line ~471)

```typescript
{horrorEntity === 4 && ( // INSIDIOUS - Red demon
  <motion.div
    initial={{ x: 2000, opacity: 0, scale: 0 }}
    animate={{ 
      x: [2000, 0, 0, -2000],
      scale: [0, 1.8, 1.8, 0]
    }}
  >
    <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}>
      <RedDemon />  // ← CSS GHOST USED HERE
    </motion.div>
  </motion.div>
)}
```

**Trigger:** Random 10% chance on any wrong answer
**Animation:** Rushes across screen from right to left

---

### Entity 5: BughuulFace 💀
**File:** `src/components/HorrorImages.tsx` (Line ~240)
**Used in:** `src/components/JumpscareSystem.tsx` (Line ~493)

```typescript
{horrorEntity === 5 && ( // SINISTER - Bughuul face
  <motion.div
    initial={{ opacity: 0, scale: 5 }}
    animate={{ 
      opacity: [0, 1, 1, 1, 0],
      scale: [5, 1.5, 1.7, 1.5, 0.5]
    }}
  >
    <motion.div animate={{ opacity: [0, 1, 0] }}>
      <BughuulFace />  // ← CSS GHOST USED HERE
    </motion.div>
  </motion.div>
)}
```

**Trigger:** Random 10% chance on any wrong answer
**Animation:** Zooms in from far away, flickers rapidly

---

### Entity 6: ValakNun 👻
**File:** `src/components/HorrorImages.tsx` (Line ~290)
**Used in:** `src/components/JumpscareSystem.tsx` (Line ~512)

```typescript
{horrorEntity === 6 && ( // THE CONJURING - Nun
  <motion.div
    initial={{ y: -1000, opacity: 0 }}
    animate={{ 
      y: [-1000, 0, 0, 0],
      scale: [0.5, 1.8, 1.8, 0]
    }}
  >
    <ValakNun />  // ← CSS GHOST USED HERE
  </motion.div>
)}
```

**Trigger:** Random 10% chance on any wrong answer
**Animation:** Falls from top of screen

---

## 🎯 How They're Triggered

### Random Selection System
```typescript
// In JumpscareSystem.tsx
const [horrorEntity, setHorrorEntity] = useState<number>(0);

useEffect(() => {
  if (trigger) {
    // Randomly select entity 0-9
    setHorrorEntity(Math.floor(Math.random() * 10));
  }
}, [trigger]);
```

### Trigger Flow
1. **User makes mistake** in any room
2. **Room calls** `triggerJumpscare('type')`
3. **Random number** generated (0-9)
4. **Corresponding entity** renders
5. **CSS ghost appears** with animation
6. **Auto-dismisses** after 2.5 seconds

---

## 📊 Usage Statistics

### Where Jumpscares Trigger

| Room | Trigger Condition | CSS Ghost Chance |
|------|------------------|------------------|
| PhishingRoom | Wrong email ID | 70% (7/10 entities) |
| MalwareRoom | Wrong analysis | 70% |
| CryptoRoom | Failed decrypt | 70% |
| NetworkRoom | Wrong anomaly | 70% |
| PasswordRoom | Weak password | 70% |
| APISecRoom | API vuln miss | 70% |
| TerminalRoom | Dangerous cmd | 70% |
| SocialEngRoom | Social eng fail | 70% |
| RedTeamRoom | Attack detected | 70% |
| WebSecRoom | XSS/SQL miss | 70% |

**Note:** 70% chance because 7 out of 10 entities use CSS ghosts (entities 0-6). Entities 7-9 still use emojis.

---

## 🔄 Integration Flow

```
User Action (Wrong Answer)
    ↓
Room Component (e.g., PhishingRoom.tsx)
    ↓
triggerJumpscare('phishing')
    ↓
JumpscareSystem.tsx
    ↓
Random Entity Selection (0-9)
    ↓
If 0-6: CSS Ghost Renders
    ↓
HorrorImages.tsx Component
    ↓
Pure CSS/SVG Art Displayed
    ↓
Animation Plays (2.5s)
    ↓
Auto-Dismiss
```

---

## 📁 File Structure

```
src/
├── components/
│   ├── HorrorImages.tsx          ← CSS GHOST DEFINITIONS
│   │   ├── RingGirl              (Entity 0)
│   │   ├── GrudgeGhost           (Entity 1)
│   │   ├── Pennywise             (Entity 2)
│   │   ├── ExorcistFace          (Entity 3)
│   │   ├── RedDemon              (Entity 4)
│   │   ├── BughuulFace           (Entity 5)
│   │   └── ValakNun              (Entity 6)
│   │
│   └── JumpscareSystem.tsx       ← CSS GHOST USAGE
│       ├── Import CSS ghosts (Line 5-11)
│       ├── Entity 0 uses RingGirl (Line 378)
│       ├── Entity 1 uses GrudgeGhost (Line 401)
│       ├── Entity 2 uses Pennywise (Line 425)
│       ├── Entity 3 uses ExorcistFace (Line 448)
│       ├── Entity 4 uses RedDemon (Line 471)
│       ├── Entity 5 uses BughuulFace (Line 493)
│       └── Entity 6 uses ValakNun (Line 512)
│
└── pages/
    ├── PhishingRoom.tsx          ← Triggers jumpscares
    ├── MalwareRoom.tsx           ← Triggers jumpscares
    ├── CryptoRoom.tsx            ← Triggers jumpscares
    ├── NetworkRoom.tsx           ← Triggers jumpscares
    ├── PasswordRoom.tsx          ← Triggers jumpscares
    ├── APISecRoom.tsx            ← Triggers jumpscares
    ├── TerminalRoom.tsx          ← Triggers jumpscares
    ├── SocialEngRoom.tsx         ← Triggers jumpscares
    ├── RedTeamRoom.tsx           ← Triggers jumpscares
    └── WebSecRoom.tsx            ← Triggers jumpscares
```

---

## 🎨 CSS Ghost Components

Each CSS ghost is a React component that returns pure CSS/SVG art:

```typescript
// Example from HorrorImages.tsx
export const RingGirl = () => (
  <motion.div className="relative" style={{ width: '400px', height: '600px' }}>
    {/* Long black hair */}
    <div style={{ background: 'linear-gradient(...)' }} />
    
    {/* Pale face */}
    <div style={{ background: 'radial-gradient(...)' }} />
    
    {/* Glowing eye */}
    <div style={{ boxShadow: '0 0 40px #ff0000' }} />
    
    {/* Distorted mouth */}
    <div style={{ borderRadius: '0 0 50% 50%' }} />
  </motion.div>
);
```

---

## ✅ Summary

**CSS Ghosts Are Used In:**
- ✅ `src/components/JumpscareSystem.tsx` (Lines 378, 401, 425, 448, 471, 493, 512)
- ✅ Triggered by all 10 room components
- ✅ 70% chance of appearing (7 out of 10 entities)
- ✅ Rendered as pure CSS/SVG art
- ✅ No image files needed
- ✅ Instant loading
- ✅ Genuinely scary!

**The CSS ghosts replace emojis to create realistic, terrifying jumpscares that actually scare users instead of making them laugh!** 💀👻🎃
