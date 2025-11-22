# 🎯 Rooms Organized by Difficulty

## Overview

The HauntHub training rooms are now organized into three difficulty tiers for progressive learning!

## Difficulty Levels

### 🟢 Beginner (3 Rooms)
**Perfect for newcomers to cybersecurity**

1. **Terminal Simulator** 🖥️
   - Master Linux commands
   - 41 tools available
   - Safe learning environment
   - Foundation for all other rooms

2. **Phishing Crypt** 📧
   - Detect suspicious emails
   - Learn email security
   - Identify phishing indicators
   - 50+ email scenarios

3. **Password Vault** 🔐
   - Test password strength
   - Learn password best practices
   - Analyze weak passwords
   - 25+ challenges

### 🟡 Intermediate (3 Rooms)
**For those with basic security knowledge**

4. **Network Chamber** 🌐
   - Analyze network traffic
   - Detect anomalies
   - Understand protocols
   - 30+ traffic patterns

5. **Malware Laboratory** 🦠
   - Analyze malicious files
   - Identify malware behavior
   - Learn detection techniques
   - 40+ malware samples

6. **Social Engineering Lab** 🎭
   - Detect manipulation tactics
   - Recognize social engineering
   - Practice critical thinking
   - 10 realistic scenarios

### 🔴 Advanced (2 Rooms)
**For experienced security practitioners**

7. **Cryptography Chamber** 🔒
   - Decrypt secret messages
   - Learn encryption algorithms
   - Solve crypto challenges
   - 50+ challenges (decrypt + concept)

8. **Red vs Blue Arena** ⚔️
   - Attack and defense scenarios
   - Penetration testing
   - Incident response
   - 100 scenarios (50 red + 50 blue)

## Visual Organization

The mansion now displays rooms in three rows:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟢 BEGINNER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[Terminal]  [Phishing]  [Password]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟡 INTERMEDIATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[Network]  [Malware]  [Social Eng]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔴 ADVANCED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[Crypto]  [Red vs Blue]
```

## Color Coding

- **Beginner**: Green (haunted-green)
- **Intermediate**: Orange (haunted-orange)
- **Advanced**: Purple (haunted-purple)

## Learning Path

### Recommended Progression

**Week 1-2: Beginner**
1. Start with Terminal Simulator
   - Learn basic Linux commands
   - Practice with security tools
   - Build command-line confidence

2. Move to Phishing Crypt
   - Apply knowledge to email analysis
   - Learn to spot red flags
   - Understand social engineering basics

3. Complete Password Vault
   - Understand password security
   - Learn best practices
   - Test password strength

**Week 3-4: Intermediate**
4. Network Chamber
   - Analyze traffic patterns
   - Detect anomalies
   - Understand network protocols

5. Malware Laboratory
   - Identify malicious behavior
   - Learn malware analysis
   - Practice threat detection

6. Social Engineering Lab
   - Advanced manipulation detection
   - Critical thinking exercises
   - Real-world scenarios

**Week 5+: Advanced**
7. Cryptography Chamber
   - Master encryption concepts
   - Solve complex challenges
   - Understand crypto algorithms

8. Red vs Blue Arena
   - Full penetration testing
   - Incident response
   - Attack and defense strategies

## Benefits of Organization

### For Users
- **Clear progression** - Know where to start
- **Skill building** - Each level builds on previous
- **Confidence** - Start easy, progress naturally
- **Achievement** - Complete tiers for satisfaction

### For Learning
- **Structured path** - Logical skill development
- **Reduced overwhelm** - Not all rooms at once
- **Better retention** - Progressive difficulty
- **Motivation** - Clear goals and milestones

## Implementation Details

### Changes Made

**File**: `src/components/RoomSelector.tsx`

1. **Added difficulty property** to Room interface
2. **Reorganized rooms** into `roomsByDifficulty` object
3. **Updated UI** to display three rows
4. **Added difficulty labels** with color coding
5. **Maintained all functionality** - rooms still clickable

### Room Distribution

| Difficulty | Rooms | Percentage |
|------------|-------|------------|
| Beginner | 3 | 37.5% |
| Intermediate | 3 | 37.5% |
| Advanced | 2 | 25% |
| **Total** | **8** | **100%** |

## UI Features

### Difficulty Headers
- Clear labels with emojis
- Color-coded text
- Separates each tier

### Room Cards
- Same hover effects
- Same click behavior
- Color matches difficulty
- Responsive layout

### Responsive Design
- Adapts to screen size
- Maintains readability
- Preserves functionality

## Future Enhancements (Optional)

Potential additions:
- **Lock advanced rooms** until beginner complete
- **Progress indicators** for each tier
- **Completion badges** per difficulty level
- **Recommended next room** suggestions
- **Difficulty ratings** within each room
- **Time estimates** per room
- **Prerequisites** displayed

## Testing

Verify the new layout:
1. Login to HauntHub
2. Navigate to mansion
3. See three rows of rooms
4. Check difficulty labels
5. Verify all rooms clickable
6. Test hover effects

## Status

✅ **Rooms reorganized by difficulty**
✅ **Visual hierarchy clear**
✅ **Color coding implemented**
✅ **All functionality preserved**
✅ **No errors**
✅ **Responsive layout**

## 🎃 Progressive Learning Path!

Users can now follow a clear progression from beginner to advanced, building skills systematically through the haunted mansion!

---

## Quick Reference

**Start Here**: Terminal Simulator (Beginner)
**Next**: Phishing Crypt → Password Vault
**Then**: Network → Malware → Social Engineering
**Finally**: Cryptography → Red vs Blue

**Total Journey**: 8 rooms, 3 difficulty levels, comprehensive cybersecurity training!
