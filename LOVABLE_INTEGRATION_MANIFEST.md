# 🎨 Lovable UI Integration Manifest

## Overview
This manifest identifies all components that contain **logic/structure** but need **visual refinement** in Lovable. The architecture is designed for clean separation: Kiro handles the brain, you handle the beauty.

---

## ✅ COMPLETED - Logic Layer (Kiro)

### Core State Management
- ✅ `src/store/gameStore.ts` - Zustand store with all game state
- ✅ `src/store/roomConfig.ts` - Room metadata and unlock logic
- ✅ `src/types/challenges.ts` - TypeScript definitions for all challenge types
- ✅ `src/hooks/useChallenge.ts` - Challenge loading, submission, hints
- ✅ `src/services/challengeService.ts` - API communication layer

### Component Structure (Logic Complete)
- ✅ `src/components/Dashboard/GameHUD.tsx` - HUD with stats display
- ✅ `src/components/Mansion/RoomNavigator.tsx` - Room grid navigation
- ✅ `src/components/Challenges/ChallengeRenderer.tsx` - Challenge router
- ✅ `src/components/Challenges/PhishingChallengeUI.tsx` - Phishing email UI
- ✅ `src/components/Challenges/AnomalyChallengeUI.tsx` - Placeholder
- ✅ `src/components/Challenges/PasswordChallengeUI.tsx` - Placeholder

---

## 🎨 READY FOR LOVABLE - Visual Enhancement Needed

### Priority 1: Core Experience

#### [ ] `src/components/Dashboard/GameHUD.tsx`
**What it does:** Displays player stats (soul points, level, XP, streak, accuracy)
**Needs from Lovable:**
- Enhance the stat badges with better glow effects
- Add particle effects when soul points increase
- Improve the XP progress bar animation
- Add subtle ghost animations around the player avatar
- Polish the color gradients and shadows

**Props Interface:**
```typescript
// No props - reads from Zustand store
// Access via: const { stats, username } = useGameStore()
```

---

#### [ ] `src/components/Mansion/RoomNavigator.tsx`
**What it does:** Grid of all mansion rooms with unlock status
**Needs from Lovable:**
- Add 3D card hover effects (tilt, depth)
- Enhance the lock/unlock animations
- Add fog/mist effects around locked rooms
- Improve the progress bar with glowing effects
- Add room-specific background images/patterns
- Polish the difficulty badges

**Props Interface:**
```typescript
interface RoomNavigatorProps {
  onRoomSelect: (roomId: RoomId) => void;
}
```

---

#### [ ] `src/components/Challenges/PhishingChallengeUI.tsx`
**What it does:** Email analysis interface for phishing detection
**Needs from Lovable:**
- Style the email display to look like a real email client
- Add hover effects on suspicious elements
- Enhance the verdict buttons (legitimate/phishing)
- Add visual feedback when indicators are selected
- Polish the submit button with better gradients
- Add subtle animations when email loads

**Props Interface:**
```typescript
interface PhishingChallengeUIProps {
  challenge: PhishingChallenge;
  onSubmit: (answer: any) => Promise<void>;
  submitting: boolean;
}
```

---

### Priority 2: Challenge UIs (To Be Built)

#### [ ] `src/components/Challenges/AnomalyChallengeUI.tsx`
**Status:** Placeholder - needs full implementation
**What it should do:** Display network traffic data with anomaly highlighting
**Lovable Tasks:**
- Design a network traffic table/graph
- Add visual indicators for anomalies
- Create interactive selection mechanism
- Add real-time "scanning" animations

---

#### [ ] `src/components/Challenges/PasswordChallengeUI.tsx`
**Status:** Placeholder - needs full implementation
**What it should do:** Password cracking interface with entropy visualization
**Lovable Tasks:**
- Design a terminal-style interface
- Add password strength meter
- Create character set selector
- Add "cracking" progress animations

---

### Priority 3: 3D Mansion (Future)

#### [ ] `src/components/Mansion/Mansion3D.tsx` (Not yet created)
**What it should do:** Three.js 3D haunted mansion navigation
**Lovable Tasks:**
- Create 3D mansion model or use primitives
- Add camera controls
- Implement room transitions
- Add atmospheric effects (fog, particles)
- Add ghost entities floating around

---

## 📋 Integration Checklist

### Before Importing to Lovable:
1. ✅ Verify all TypeScript types are exported
2. ✅ Ensure components use clear prop interfaces
3. ✅ Confirm Zustand store is accessible
4. ✅ Test that all logic functions work independently

### In Lovable:
1. Import component files
2. Focus on CSS/Tailwind styling
3. Add Framer Motion animations
4. Enhance visual effects (shadows, glows, particles)
5. Test responsive design
6. Ensure accessibility (ARIA labels, keyboard nav)

### After Lovable Enhancement:
1. Export styled components back to project
2. Test integration with game logic
3. Verify performance (60fps target)
4. Check horror theme consistency

---

## 🎯 Design System Reference

### Colors (from tech.md)
- **Primary:** `#8B5CF6` (Deep Purple)
- **Accent:** `#F97316` (Electric Orange)
- **Glow:** `#10B981` (Neon Green)
- **Dark:** `#1F2937` (Background)

### Animation Principles
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)`
- Subtle ghost effects on interactions
- Page transitions with fog effect
- Glow effects on hover

### Icons (lucide-react)
- Ghosts, skulls, bats, spiders
- Security-themed icons
- Glow effects on hover

---

## 🔥 Quick Start for Lovable

1. **Import the component** you want to enhance
2. **Keep the logic intact** - don't modify:
   - `useState` hooks
   - `useGameStore` calls
   - Event handlers (onClick, onSubmit)
   - Conditional rendering logic
3. **Enhance the visuals**:
   - Tailwind classes
   - Framer Motion animations
   - SVG effects
   - Gradient backgrounds
4. **Test with mock data** if needed

---

## 📞 Communication Protocol

### When You Need Logic Changes:
- Ask Kiro to modify the hook/store
- Don't change TypeScript interfaces without coordination

### When Kiro Needs Visual Updates:
- Provide component name and specific styling needs
- Include design references if available

---

## 🚀 Next Steps

1. **You (User):** Import `GameHUD.tsx` into Lovable and enhance visuals
2. **Kiro:** Build backend API endpoints while you work on UI
3. **You:** Move to `RoomNavigator.tsx` for 3D card effects
4. **Kiro:** Implement AI service layer (Python FastAPI)
5. **You:** Polish `PhishingChallengeUI.tsx` email client design
6. **Together:** Integration testing and performance optimization

---

## 💡 Pro Tips

- **Performance:** Keep animations under 16ms (60fps)
- **Accessibility:** Ensure all interactive elements have focus states
- **Mobile:** Test responsive design on small screens
- **Theme:** Maintain spooky atmosphere with subtle effects
- **Loading States:** Add skeleton loaders for async data

---

**Ready to make this haunted mansion beautiful? Let's go! 👻🎨**
