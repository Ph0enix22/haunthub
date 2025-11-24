# Testing the Professional Horror Jumpscare System

## 🧪 Quick Test Setup

### 1. Create a Test Page

Create `src/pages/HorrorTest.tsx`:

```typescript
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ProfessionalJumpscare, 
  useProfessionalJumpscare,
  SecurityCameraSystem,
  ThreatHuntingMode,
  JumpscareTrigger
} from '../components/ProfessionalJumpscareSystem';

export function HorrorTest() {
  const { jumpscareState, triggerJumpscare } = useProfessionalJumpscare();
  const [showSurveillance, setShowSurveillance] = useState(false);
  const [showThreatHunting, setShowThreatHunting] = useState(false);

  const triggers: JumpscareTrigger[] = [
    'weak_password',
    'firewall_disabled',
    'suspicious_email',
    'unpatched_vulnerability',
    'unsecured_api',
    'exposed_wallet',
    'admin_privileges',
    'xss_attack',
    'csrf_token_missing'
  ];

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <ProfessionalJumpscare {...jumpscareState} />
      
      {showSurveillance && (
        <SecurityCameraSystem 
          onThreatDetected={(type) => triggerJumpscare(type)} 
        />
      )}
      
      {showThreatHunting && (
        <ThreatHuntingMode 
          onEvidenceFound={(evidence) => console.log('Evidence:', evidence)} 
        />
      )}

      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-black text-white mb-8">
          Horror System Test Suite
        </h1>
        
        <div className="bg-gray-800 border-2 border-purple-500 rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-purple-500 mb-6">
            Test All Jumpscares
          </h2>
          
          <div className="grid grid-cols-3 gap-4">
            {triggers.map((trigger) => (
              <motion.button
                key={trigger}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => triggerJumpscare(trigger)}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-6 rounded-lg"
              >
                {trigger.replace(/_/g, ' ').toUpperCase()}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="bg-gray-800 border-2 border-green-500 rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-green-500 mb-6">
            Test Game Mechanics
          </h2>
          
          <div className="space-y-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowSurveillance(!showSurveillance)}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-lg"
            >
              {showSurveillance ? 'Hide' : 'Show'} FNAF Surveillance System
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowThreatHunting(!showThreatHunting)}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-lg"
            >
              {showThreatHunting ? 'Hide' : 'Show'} Phasmophobia Threat Hunting
            </motion.button>
          </div>
        </div>

        <div className="bg-gray-800 border-2 border-yellow-500 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-yellow-500 mb-6">
            Test Custom CVE Info
          </h2>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => triggerJumpscare('unpatched_vulnerability', {
              cveNumber: 'CVE-2024-TEST-001',
              attackVector: 'This is a test attack vector with custom information',
              mitigation: 'This is a test mitigation strategy'
            })}
            className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-4 px-6 rounded-lg"
          >
            Test Custom CVE Information
          </motion.button>
        </div>
      </div>
    </div>
  );
}
```

### 2. Add Route

In your router configuration:

```typescript
import { HorrorTest } from './pages/HorrorTest';

// Add route
<Route path="/horror-test" element={<HorrorTest />} />
```

### 3. Access Test Page

Navigate to: `http://localhost:5173/horror-test`

---

## 🎯 Test Checklist

### Visual Tests

#### ✅ Entity Rendering
- [ ] BruteForceEntity displays correctly (skeletal hacker, binary code)
- [ ] RansomwareDemon displays correctly (demon with padlock eyes)
- [ ] PhishingHorror displays correctly (mask peeling away)
- [ ] DDoSFlood displays correctly (50+ faces flooding)
- [ ] ZeroDayExploit displays correctly (glitching creature)
- [ ] BotnetZombies displays correctly (15 synchronized zombies)
- [ ] SQLInjectionTentacles displays correctly (6 tentacles)
- [ ] CryptojackerGhost displays correctly (translucent ghost)
- [ ] PrivilegeEscalationNightmare displays correctly (growing entity)

#### ✅ Visual Effects
- [ ] Static/VHS noise overlay appears
- [ ] Scan lines visible (60 lines)
- [ ] Chromatic aberration (red/cyan split)
- [ ] Camera shake effect works
- [ ] White flash transitions
- [ ] Red vignette (blood effect)
- [ ] Glitch lines appear
- [ ] Emergency red lighting pulses
- [ ] Smooth animations (60fps)

#### ✅ Educational Content
- [ ] CVE/CWE number displays after 2 seconds
- [ ] Attack vector explanation shows
- [ ] Mitigation strategy displays
- [ ] Text is readable and professional
- [ ] No emojis anywhere

### Functional Tests

#### ✅ Trigger System
- [ ] Each trigger type works
- [ ] Custom CVE info displays correctly
- [ ] Cooldown system works (10 second minimum)
- [ ] Multiple triggers don't overlap
- [ ] onComplete callback fires

#### ✅ Game Mechanics
- [ ] SecurityCameraSystem renders
- [ ] Camera selection works
- [ ] Power drains over time
- [ ] Threats move when unwatched
- [ ] Jumpscare triggers on breach
- [ ] ThreatHuntingMode renders
- [ ] Proximity meter updates
- [ ] Evidence collection works

#### ✅ Audio
- [ ] Horror sound plays on trigger
- [ ] Sound doesn't overlap
- [ ] Volume is appropriate
- [ ] No audio errors in console

### Performance Tests

#### ✅ Optimization
- [ ] Animations run at 60fps
- [ ] No lag during jumpscare
- [ ] Memory doesn't leak
- [ ] Components unmount cleanly
- [ ] No console errors
- [ ] No console warnings

---

## 🔍 Browser Console Tests

Open browser console and test programmatically:

```javascript
// Test basic trigger
triggerJumpscare('weak_password');

// Wait 10 seconds (cooldown), then test another
setTimeout(() => {
  triggerJumpscare('ransomware');
}, 10000);

// Test custom CVE
triggerJumpscare('unpatched_vulnerability', {
  cveNumber: 'CVE-2024-12345',
  attackVector: 'Test attack vector',
  mitigation: 'Test mitigation'
});

// Test rapid triggers (should respect cooldown)
triggerJumpscare('weak_password');
triggerJumpscare('ransomware'); // Should be blocked
triggerJumpscare('phishing'); // Should be blocked
```

---

## 📊 Expected Results

### Weak Password Trigger
1. White flash (0.2s)
2. BruteForceEntity appears (full screen)
3. Binary code streams from eyes
4. Terminal green glow
5. Lock icon at top
6. "BRUTE FORCE ATTACK" text
7. After 2s: Educational content
8. CVE: CWE-521
9. Attack vector explanation
10. Mitigation strategy

### Ransomware Trigger
1. White flash
2. RansomwareDemon appears
3. Padlock eyes glow red
4. "RANSOMWARE ATTACK" text
5. "FILES ENCRYPTING" subtext
6. After 2s: Educational content
7. CVE: CVE-2024-RANSOMWARE
8. Ransom message details
9. Prevention strategies

### Phishing Trigger
1. White flash
2. PhishingHorror appears
3. User avatar mask
4. Peels away to static
5. "PHISHING ATTACK" text
6. "CREDENTIALS STOLEN" subtext
7. After 2s: Educational content
8. CVE: CAPEC-98
9. Social engineering tactics
10. 2FA recommendations

---

## 🐛 Common Issues & Solutions

### Issue: Jumpscare doesn't appear
**Solution**: Check that `<ProfessionalJumpscare {...jumpscareState} />` is in your JSX

### Issue: Multiple jumpscares overlap
**Solution**: Cooldown system should prevent this. Check console for errors.

### Issue: Entity doesn't fill screen
**Solution**: Check that parent container doesn't have `overflow: hidden`

### Issue: Audio doesn't play
**Solution**: Browser may block audio without user interaction. Click page first.

### Issue: Animations are laggy
**Solution**: Check browser performance. Reduce number of scan lines if needed.

### Issue: Educational content doesn't show
**Solution**: Wait full 2 seconds. Check `showEducation` state.

---

## 🎮 User Testing Script

### Test with Real Users

1. **Don't warn them** - Surprise is key
2. **Observe reactions** - Should physically recoil
3. **Ask questions**:
   - "Did you remember the CVE number?"
   - "Will you make that mistake again?"
   - "Was it too scary or just right?"
   - "Did you learn something?"

### Expected User Reactions
- Initial shock/surprise
- Physical recoil from screen
- Elevated heart rate
- Nervous laughter
- **Strong memory of the lesson**

---

## 📈 Success Metrics

### Visual Quality
- ✅ Entities look professional (not emoji-based)
- ✅ Full-screen coverage
- ✅ Smooth 60fps animations
- ✅ Game-quality effects

### Educational Impact
- ✅ Users remember CVE numbers
- ✅ Users understand attack vectors
- ✅ Users know mitigation strategies
- ✅ Users don't repeat mistakes

### Professional Standards
- ✅ Zero emojis
- ✅ Technical aesthetics
- ✅ Proper iconography
- ✅ Clear typography

### User Experience
- ✅ Genuinely scary
- ✅ Not overwhelming
- ✅ Educational value clear
- ✅ Memorable experience

---

## 🎬 Video Testing

Record screen while testing to verify:
1. Smooth animations
2. Proper timing
3. Visual effects quality
4. Educational content readability
5. Overall impact

---

## ✅ Final Verification

Before deploying to production:

- [ ] All 9 entities tested
- [ ] All 10 trigger types work
- [ ] Custom CVE info displays
- [ ] Surveillance system works
- [ ] Threat hunting works
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] Performance is good
- [ ] Educational content clear
- [ ] Zero emojis confirmed
- [ ] User testing completed
- [ ] Documentation reviewed

---

## 🎊 Testing Complete

Once all tests pass, the Professional Horror Jumpscare System is ready for production deployment across all HauntHub rooms.

**Remember**: The goal is to create **genuinely scary** experiences that make security lessons **unforgettable** while maintaining **professional standards**.
