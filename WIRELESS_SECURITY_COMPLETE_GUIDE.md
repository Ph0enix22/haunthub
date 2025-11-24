# 🔐 Wireless Security Hunt - Complete Guide

## 🎮 4 Unique Game Modes

---

## 1️⃣ ROGUE HUNT MODE 🕵️

### **What You're Learning:**
- Evil Twin attack detection
- WPA2 encryption doesn't guarantee safety
- Vendor fingerprinting
- Signal analysis and anomaly detection
- Uptime correlation with threat assessment

### **How to Play:**

**STEP 1: Scan the Network (Only 2 Scans!)**
- Click "Scan Network" to reveal all WiFi access points
- Use scans strategically - you only get 2 per level
- Plan when to scan based on your analysis needs

**STEP 2: Analyze Access Points**
- Click any WiFi icon on the map to inspect it
- Basic view shows: SSID, Encryption, Signal, Channel, MAC
- Click "Show Advanced Analysis" for critical data:
  - **Vendor**: Unknown/Generic/Raspberry Pi = RED FLAG
  - **Uptime**: Less than 1 day on "corporate" network = SUSPICIOUS
  - **Beacon Interval**: Less than 95ms = AGGRESSIVE (rogue behavior)
  - **Signal Stability Graph**: Erratic patterns = POSSIBLE ROGUE
  - **Connected Devices**: Few devices on "public" network = SUSPICIOUS

**STEP 3: Look for Subtle Clues**
Rogues now use WPA2 encryption to appear legitimate! Look for:
- ✅ **Duplicate SSIDs** with different vendors (Evil Twin!)
- ✅ **Short uptime** (hours vs days) on enterprise networks
- ✅ **Wrong channels** (channel 4 instead of 1/6/11)
- ✅ **Vendor mismatches** (same SSID, different vendor)
- ✅ **Unstable signals** (check the graph!)
- ✅ **Aggressive beaconing** (< 95ms interval)

**STEP 4: Make Your Decision**
- "Identify as Rogue" = +100 points if correct, -1 life + jumpscare if wrong
- "Mark as Safe" = +50 points if correct, -1 life + jumpscare if wrong

### **Pro Strategy:**
1. Scan immediately to see all APs
2. Look for duplicate SSIDs first (Evil Twins)
3. Compare vendors on duplicates
4. Check uptime on all suspicious APs
5. Use Advanced Analysis on borderline cases
6. Save second scan for verification if needed

### **Difficulty:**
- 120 seconds per level
- Only 2 scans
- 3-5 rogues per level (harder to find)
- Rogues use WPA2 encryption
- Only ONE subtle clue per rogue

---

## 2️⃣ PACKET CAPTURE MODE 📡

### **What You're Learning:**
- WPA handshake capture (used in password cracking)
- Packet type identification
- Network traffic analysis
- Timing and reflexes for security monitoring
- Deauth attack recognition

### **How to Play:**

**STEP 1: Understand the Packet Stream**
The screen shows live network traffic in real-time:
- **GREEN packets** = WPA Handshakes (CAPTURE THESE!)
- **RED packets** = Deauth attacks (ignore)
- **GRAY packets** = Normal traffic (ignore)

**STEP 2: Capture Handshakes**
- Handshakes appear RARELY (only 10% of packets)
- They appear for a few seconds then disappear
- Click GREEN packets immediately when you see them
- Each handshake = +300 points

**STEP 3: Avoid Wrong Clicks**
- Clicking RED or GRAY packets = LOSE LIFE + jumpscare
- You must be precise and fast
- Watch the packet type label carefully

**STEP 4: Advance Levels**
- Need 8 handshakes to complete level 1
- Each level requires +5 more handshakes
- Only 45 seconds per level
- Packets spawn every 0.8 seconds (FAST!)

### **Pro Strategy:**
1. Focus on the center of the screen
2. Ignore packet details - just look for GREEN color
3. Click immediately when you see green
4. Don't panic-click - accuracy over speed
5. Handshakes show "⚡ CLICK TO CAPTURE! ⚡" text

### **Difficulty:**
- Only 45 seconds
- Handshakes are RARE (10% spawn rate)
- Fast packet generation (0.8s intervals)
- Wrong click = lose life
- Need 8+ handshakes per level

---

## 3️⃣ DEAUTH DEFENSE MODE 🛡️

### **What You're Learning:**
- Deauthentication attack detection
- 802.11w Management Frame Protection
- Real-time threat response
- Memory and pattern recognition
- False positive avoidance

### **How to Play:**

**STEP 1: Scan and Memorize (CRITICAL!)**
- You only get 1 scan for the entire level!
- Scan immediately when game starts
- Study the AP list carefully
- Memorize which APs are rogues by checking:
  - Vendor (Unknown/Generic = rogue)
  - Uptime (short = rogue)
  - Encryption (but rogues can use WPA2!)
  - Channel (non-standard = suspicious)

**STEP 2: Wait for Attacks**
- Attacks come every 5 seconds
- Can come from ANY AP (not just rogues!)
- You have 2 SECONDS to decide

**STEP 3: Make Split-Second Decisions**
When RED ALERT appears:
1. Check which AP is being attacked
2. Remember if it's a rogue (from your scan)
3. ONLY block if it's a rogue AP
4. Click "BLOCK ATTACK" within 2 seconds

**STEP 4: Understand Consequences**
- Block rogue AP = +500 points
- Block legitimate AP = LOSE LIFE + jumpscare
- Don't block in time = LOSE LIFE + jumpscare
- Need 8+ correct blocks to advance

### **Pro Strategy:**
1. Scan immediately - don't waste time
2. Write down or memorize rogue AP names
3. Look for patterns (all "Unknown" vendors are rogues)
4. When alert appears, check your mental list
5. If unsure, it's better to not block (50/50 chance)

### **Difficulty:**
- Only 1 scan per level!
- 2 seconds to decide
- Attacks from ANY AP (not just rogues)
- Wrong block = lose life
- Need 8+ correct blocks
- 90 seconds total

---

## 4️⃣ WPS CRACKER MODE 🔓

### **What You're Learning:**
- WPS PIN vulnerability exploitation
- Default PIN patterns
- Brute force attack methodology
- Risk vs reward decision making
- Common security misconfigurations

### **How to Play:**

**STEP 1: Scan for Targets**
- Scan network to find all APs
- You get 2 scans per level
- Look for suspicious APs (rogues use weak PINs)

**STEP 2: Select Target**
- Click an AP from the left panel
- Check its vendor and uptime
- Rogues typically have:
  - Unknown/Generic vendors
  - Short uptime
  - Suspicious SSIDs

**STEP 3: Guess the PIN**
- Enter 8-digit WPS PIN
- Use the quick-fill buttons for common patterns
- Rogue APs use these patterns:
  - **12345670** (most common)
  - **00000000**
  - **11111111**
  - **12341234**
  - **87654321**
  - **11223344**
  - **12344321**
  - **10101010**

**STEP 4: Attempt Crack**
- Click "Attempt Crack"
- Correct PIN = +1000 points (if rogue) or +100 (if legitimate)
- Wrong PIN = LOSE LIFE + LOSE 200 POINTS + jumpscare

### **Pro Strategy:**
1. Scan and identify rogues first
2. Try 12345670 on suspicious APs first
3. If that fails, try 00000000, then 11111111
4. Don't guess randomly - you lose points!
5. Focus on cracking rogues (10x more points)
6. Each AP uses a different pattern (based on ID)

### **Difficulty:**
- Only 60 seconds
- Wrong guess = lose life + lose points
- 8 different PIN patterns
- Must crack ALL rogues to advance
- Legitimate APs give minimal points

---

## 🎯 SCORING SYSTEM

### Rogue Hunt:
- Correct rogue identification: +100
- Correct safe marking: +50
- Wrong identification: -1 life

### Packet Capture:
- Handshake captured: +300
- Wrong packet clicked: -1 life

### Deauth Defense:
- Correct block: +500
- Wrong block: -1 life
- Timeout: -1 life

### WPS Cracker:
- Rogue cracked: +1000
- Legitimate cracked: +100
- Wrong PIN: -1 life, -200 points

---

## 💀 LIVES SYSTEM

- Start with 3 lives
- Lose all lives = Game Over
- Wrong decisions trigger horror jumpscares
- Each jumpscare teaches you the security lesson

---

## 📈 PROGRESSION

- Complete level = Advance to next
- Each level gets harder:
  - More APs to analyze
  - More rogues to find
  - Faster packet streams
  - More attacks to block
  - More complex PIN patterns

---

## 🏆 MASTERY TIPS

1. **Rogue Hunt**: Always use Advanced Analysis on duplicates
2. **Packet Capture**: Focus on color, not details
3. **Deauth Defense**: Memorize rogues before attacks start
4. **WPS Cracker**: Start with 12345670, then 00000000

---

## 🔥 REAL-WORLD APPLICATIONS

### Rogue Hunt teaches:
- Evil Twin attack detection in coffee shops
- Corporate network security auditing
- Wireless IDS/IPS configuration

### Packet Capture teaches:
- Aircrack-ng handshake capture
- Wireshark packet analysis
- Network monitoring skills

### Deauth Defense teaches:
- 802.11w importance
- Real-time incident response
- False positive management

### WPS Cracker teaches:
- WPS vulnerability exploitation
- Default configuration risks
- Penetration testing methodology

---

## ⚠️ DIFFICULTY COMPARISON

**Easiest**: Packet Capture (reflexes)
**Medium**: WPS Cracker (pattern recognition)
**Hard**: Rogue Hunt (analysis)
**Hardest**: Deauth Defense (memory + speed)

---

## 🎓 LEARNING OUTCOMES

After mastering all modes, you'll understand:
- ✅ Wireless attack vectors
- ✅ Evil Twin detection
- ✅ WPA handshake capture
- ✅ Deauth attack mitigation
- ✅ WPS vulnerabilities
- ✅ Network traffic analysis
- ✅ Real-time threat response
- ✅ Security tool usage (conceptual)

**Good luck, and remember: Wrong choices trigger horror jumpscares! 👻**
