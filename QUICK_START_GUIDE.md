# HauntHub - Quick Start Guide 🎃

## Access the New Rooms

### 1. Social Engineering Lab
**URL:** `http://localhost:5173/room/socialeng`

**How to Play:**
1. Read the scenario carefully
2. Select the best response from 4 options
3. Submit your answer
4. Learn from the detailed explanation
5. Build your streak for bonus points!

**Tips:**
- Look for urgency tactics
- Verify through official channels
- Never share sensitive info without verification
- Use the hint button if stuck

---

### 2. Red Team vs Blue Team Arena
**URL:** `http://localhost:5173/room/redteam`

**How to Play:**
1. Choose your team (Red = Attack, Blue = Defend)
2. Select difficulty (Easy, Medium, Hard)
3. **Red Team:** Type commands to execute attacks step-by-step
4. **Blue Team:** Enter 3 defense actions to stop the threat
5. Build combos for bonus points!

**Tips:**
- Read hints carefully
- Type the action word (e.g., "scan", "block", "isolate")
- Red Team: Follow the attack chain
- Blue Team: Think like an incident responder

---

### 3. Wireless Security Hunt
**URL:** `http://localhost:5173/room/wireless`

**How to Play:**
1. Scan the network to discover access points
2. Analyze each AP's details (encryption, signal, MAC)
3. Identify rogue access points
4. Flag them to remove from the network
5. Complete all rogues to advance to next level!

**Tips:**
- Look for weak encryption (WEP, Open)
- Check for duplicate SSIDs
- Suspicious signal patterns
- Use the hints if needed

---

## Navigation

### From Mansion:
1. Login at `http://localhost:5173/login`
2. Enter the mansion at `http://localhost:5173/mansion`
3. Click on any room door to enter

### Direct Access:
- Social Engineering: `/room/socialeng`
- Red Team Arena: `/room/redteam`
- Wireless Security: `/room/wireless`

---

## Scoring System

### Social Engineering:
- **Easy:** 20-25 points
- **Medium:** 30-35 points
- **Hard:** 40 points
- **Speed Bonus:** +10 pts (< 30s), +5 pts (< 60s)
- **Streak Bonus:** Displayed on screen

### Red Team:
- **Easy:** 18-25 points
- **Medium:** 30-43 points
- **Hard:** 45-70 points
- **Combo Multiplier:** +5 pts per consecutive correct action

### Wireless Security:
- **Correct Identification:** 50-100 points per rogue
- **Wrong Identification:** -25 points
- **Level Bonus:** Points increase with level

---

## Keyboard Shortcuts

- **Enter:** Submit answer (in text inputs)
- **Esc:** Close modals/hints
- **Tab:** Navigate between options

---

## Troubleshooting

### Server Not Running?
```bash
# Backend
cd server
npm run dev

# Frontend
cd ..
npm run dev
```

### Can't Access Rooms?
1. Make sure you're logged in
2. Check that both servers are running
3. Clear browser cache if needed

### Scenarios Not Loading?
1. Check browser console for errors
2. Verify backend is running on port 3000
3. Check CORS settings in server/index.js

---

## Features to Explore

### Social Engineering:
- ✨ 10 realistic scenarios
- 📊 Statistics dashboard (click "Show Stats")
- 🔥 Streak tracking
- 💡 Hint system
- 👻 Ghost jumpscares on wrong answers

### Red Team:
- ⚔️ Dual-mode gameplay
- 🎯 3 difficulty levels
- 🔥 Combo system
- 💥 Particle effects
- 💀 Skull animations

### Wireless Security:
- 📡 Network scanning
- 🔍 Detailed AP analysis
- 📈 Level progression
- 💡 Security tips
- ⚠️ Threat descriptions with CVEs

---

## Help & Support

### In-Game Help:
- Look for the 💬 chatbot icon in bottom-right
- Click "Show Hints" buttons
- Read explanations after each answer

### Documentation:
- `ROOMS_IMPLEMENTATION_COMPLETE.md` - Full technical details
- `IMPLEMENTATION_SUMMARY.md` - Overview and status
- `API_SECURITY_ROOM_COMPLETE.md` - API Security room docs
- `HIGH_IMPACT_ENHANCEMENTS_COMPLETE.md` - Enhancement features

---

## Have Fun! 🎃👻💀

Remember: This is a **learning platform**. Don't worry about getting answers wrong - each mistake is a learning opportunity with detailed explanations!

**Pro Tip:** Try to beat your own high score and build the longest streak possible! 🔥
