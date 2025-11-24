# Visual Entity Guide - Professional Horror Entities

## 🎨 Complete Visual Reference (NO EMOJIS)

This guide shows exactly what each horror entity looks like and when to use it.

---

## 1. BruteForceEntity 💀➡️🔓

### Visual Description
```
┌─────────────────────────────────────────┐
│                                         │
│         [SKELETAL HACKER]               │
│                                         │
│    ┌─────────────────────┐             │
│    │  SKULL STRUCTURE    │             │
│    │  ┌───┐      ┌───┐   │             │
│    │  │ 1 │      │ 0 │   │ ← Binary    │
│    │  │ 0 │      │ 1 │   │   streaming │
│    │  │ 1 │      │ 0 │   │   from eyes │
│    │  └───┘      └───┘   │             │
│    │                     │             │
│    │    ┌─────────┐      │             │
│    │    │  MOUTH  │      │             │
│    │    └─────────┘      │             │
│    └─────────────────────┘             │
│                                         │
│  BRUTE FORCE ATTACK DETECTED            │
│                                         │
└─────────────────────────────────────────┘
```

### Colors
- Background: Black (#000000)
- Skull: Dark gray (#1a1a1a)
- Binary code: Terminal green (#00ff00)
- Glow: Green (#00ff00)
- Border: Green (#00ff00)

### When to Use
- **Trigger**: `weak_password`
- **Scenario**: User creates weak password
- **CVE**: CWE-521
- **Message**: "PASSWORD CRACKED IN 0.3 SECONDS"

---

## 2. RansomwareDemon 👹➡️🔒

### Visual Description
```
┌─────────────────────────────────────────┐
│                                         │
│         [DEMONIC ENTITY]                │
│                                         │
│    ┌─────────────────────┐             │
│    │   /\        /\      │ ← Horns     │
│    │  /  \      /  \     │             │
│    │                     │             │
│    │  ┌─┐        ┌─┐     │             │
│    │  │🔒│       │🔒│    │ ← Padlock   │
│    │  └─┘        └─┘     │   eyes      │
│    │                     │             │
│    │    ┌─────────┐      │             │
│    │    │ FANGS   │      │             │
│    │    └─────────┘      │             │
│    └─────────────────────┘             │
│                                         │
│  YOUR FILES ARE ENCRYPTED               │
│  PAY 10 BTC TO DECRYPT                  │
│                                         │
└─────────────────────────────────────────┘
```

### Colors
- Background: Black (#000000)
- Body: Blood red (#8b0000)
- Eyes: Red padlock symbols (#ff0000)
- Glow: Red (#ff0000)
- Text: Red (#ff0000)

### When to Use
- **Trigger**: `firewall_disabled`
- **Scenario**: User disables firewall
- **CVE**: CVE-2024-RANSOMWARE
- **Message**: "FILES ENCRYPTING - FIREWALL OFFLINE"

---

## 3. PhishingHorror 🎭➡️📧

### Visual Description
```
┌─────────────────────────────────────────┐
│                                         │
│      [IDENTITY THEFT]                   │
│                                         │
│  ┌─────────────┐  ┌─────────────┐      │
│  │ USER AVATAR │  │   STATIC    │      │
│  │     👤      │→ │ ▓▓▓▓▓▓▓▓▓▓  │      │
│  │             │  │ ▓▓▓▓▓▓▓▓▓▓  │      │
│  │  Peeling    │  │ ▓▓▓▓▓▓▓▓▓▓  │      │
│  │   Away      │  │ CORRUPTED   │      │
│  └─────────────┘  └─────────────┘      │
│                                         │
│  CREDENTIALS STOLEN                     │
│  IDENTITY COMPROMISED                   │
│                                         │
└─────────────────────────────────────────┘
```

### Colors
- Avatar: Blue gradient (#4a5568 to #2d3748)
- Static: Black/white pattern
- Glow: Blue (#3b82f6)
- Text: Blue (#3b82f6)

### When to Use
- **Trigger**: `suspicious_email`
- **Scenario**: User clicks phishing email
- **CVE**: CAPEC-98
- **Message**: "CREDENTIALS STOLEN - IDENTITY COMPROMISED"

---

## 4. DDoSFlood 🌊➡️💀💀💀

### Visual Description
```
┌─────────────────────────────────────────┐
│                                         │
│    [OVERWHELMING FLOOD]                 │
│                                         │
│  😱 😱 😱 😱 😱 😱 😱 😱 😱 😱          │
│  😱 😱 😱 😱 😱 😱 😱 😱 😱 😱          │
│  😱 😱 😱 😱 😱 😱 😱 😱 😱 😱          │
│  😱 😱 😱 😱 😱 😱 😱 😱 😱 😱          │
│  😱 😱 😱 😱 😱 😱 😱 😱 😱 😱          │
│                                         │
│  DDoS ATTACK                            │
│  SYSTEM OVERLOAD                        │
│  ████████████████████                   │
│                                         │
└─────────────────────────────────────────┘
```

### Colors
- Faces: Purple (#7c3aed)
- Background: Black (#000000)
- Glow: Purple (#7c3aed)
- Text: Purple (#7c3aed)

### When to Use
- **Trigger**: `csrf_token_missing`
- **Scenario**: CSRF vulnerability exploited
- **CVE**: CAPEC-469
- **Message**: "10,000+ REQUESTS/SEC"

---

## 5. ZeroDayExploit ⚡➡️🔓

### Visual Description
```
┌─────────────────────────────────────────┐
│                                         │
│    [GLITCHING ENTITY]                   │
│                                         │
│    ┌─────────────────────┐             │
│    │ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │ ← Glitch    │
│    │ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │   layers    │
│    │                     │             │
│    │  [VOID]    [VOID]   │ ← Hollow    │
│    │                     │   eyes      │
│    │                     │             │
│    │  Reality Breaking   │             │
│    │  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │             │
│    └─────────────────────┘             │
│                                         │
│  CVE-2024-XXXXX                         │
│  ZERO-DAY EXPLOIT ACTIVE                │
│  FIREWALL BYPASSED                      │
│                                         │
└─────────────────────────────────────────┘
```

### Colors
- Body: Yellow gradient (#eab308)
- Glitch: Red/cyan chromatic aberration
- Glow: Yellow (#eab308)
- Text: Yellow (#eab308)

### When to Use
- **Trigger**: `unpatched_vulnerability`
- **Scenario**: Unpatched software exploited
- **CVE**: CVE-2024-XXXXX (customizable)
- **Message**: "ZERO-DAY EXPLOIT - REMOTE CODE EXECUTION"

---

## 6. BotnetZombies 🧟➡️🧟‍♀️🧟‍♂️

### Visual Description
```
┌─────────────────────────────────────────┐
│                                         │
│    [SYNCHRONIZED ZOMBIES]               │
│                                         │
│  🧟  🧟  🧟  🧟  🧟                     │
│   │   │   │   │   │  ← Network         │
│   └───┴───┴───┴───┘    connections     │
│                                         │
│  🧟  🧟  🧟  🧟  🧟                     │
│   │   │   │   │   │                    │
│   └───┴───┴───┴───┘                    │
│                                         │
│  🧟  🧟  🧟  🧟  🧟                     │
│   │   │   │   │   │                    │
│   └───┴───┴───┴───┘                    │
│                                         │
│  BOTNET DETECTED                        │
│  10,000+ INFECTED HOSTS                 │
│                                         │
└─────────────────────────────────────────┘
```

### Colors
- Bodies: Gray (#374151)
- Eyes: Dead pixel black (#000000)
- Network lines: Gray (#6b7280)
- Text: Gray (#6b7280)

### When to Use
- **Trigger**: `xss_attack`
- **Scenario**: XSS vulnerability exploited
- **CVE**: CWE-79
- **Message**: "MALICIOUS SCRIPT INJECTED - SESSION HIJACKED"

---

## 7. SQLInjectionTentacles 🐙➡️💉

### Visual Description
```
┌─────────────────────────────────────────┐
│                                         │
│    [INJECTION TENTACLES]                │
│                                         │
│  ╱                             ╲        │
│ ╱                               ╲       │
│╱                                 ╲      │
│                                         │
│         SQL INJECTION                   │
│         ' OR '1'='1' --                 │
│                                         │
│╲                                 ╱      │
│ ╲                               ╱       │
│  ╲                             ╱        │
│                                         │
│  DATABASE COMPROMISED                   │
│  EXTRACTING ALL RECORDS...              │
│                                         │
└─────────────────────────────────────────┘
```

### Colors
- Tentacles: Green (#10b981)
- Glow: Green (#10b981)
- Code: Green monospace
- Text: Green (#10b981)

### When to Use
- **Trigger**: `unsecured_api`
- **Scenario**: SQL injection in API
- **CVE**: CWE-89
- **Message**: "DATABASE COMPROMISED - EXTRACTING ALL RECORDS"

---

## 8. CryptojackerGhost 👻➡️₿

### Visual Description
```
┌─────────────────────────────────────────┐
│                                         │
│    [TRANSLUCENT GHOST]                  │
│                                         │
│       ╱───────╲                         │
│      ╱         ╲                        │
│     │  ○   ○   │  ← Empty eye sockets  │
│     │           │                       │
│     │     ○     │                       │
│     │           │                       │
│      ╲         ╱                        │
│       ╲───────╱                         │
│         ╲   ╱                           │
│          ╲ ╱                            │
│           V                             │
│                                         │
│  ₿ ← Floating cryptocurrency            │
│                                         │
│  CRYPTOJACKER ACTIVE                    │
│  CPU: 100% | MINING FOR ATTACKER        │
│                                         │
└─────────────────────────────────────────┘
```

### Colors
- Body: Translucent yellow (rgba(251, 191, 36, 0.6))
- Eyes: Black voids (#000000)
- Symbols: Yellow (#fbbf24)
- Text: Yellow (#fbbf24)

### When to Use
- **Trigger**: `exposed_wallet`
- **Scenario**: Cryptocurrency wallet exposed
- **CVE**: CAPEC-636
- **Message**: "CPU HIJACKED - MINING FOR ATTACKER"

---

## 9. PrivilegeEscalationNightmare 👑➡️💀

### Visual Description
```
┌─────────────────────────────────────────┐
│                                         │
│    [GROWING ENTITY]                     │
│                                         │
│         ╱───╲                           │
│        │ 👑 │  ← Admin crown            │
│        ╱─────╲                          │
│       │       │                         │
│      │  ●   ●  │ ← Glowing red eyes    │
│     │           │                       │
│    │             │                      │
│   │               │                     │
│  │                 │                    │
│ │                   │                   │
││                     │                  │
│                                         │
│  PRIVILEGE ESCALATION                   │
│  ROOT ACCESS GRANTED                    │
│  SYSTEM COMPROMISED                     │
│                                         │
└─────────────────────────────────────────┘
```

### Colors
- Body: Blood red (#dc2626)
- Crown: Gold (#fbbf24)
- Eyes: Glowing red (#ff0000)
- Text: Red (#dc2626)

### When to Use
- **Trigger**: `admin_privileges`
- **Scenario**: Privilege escalation attack
- **CVE**: CWE-269
- **Message**: "ROOT ACCESS GRANTED - TOTAL SYSTEM CONTROL"

---

## 🎨 Design Principles

### All Entities Follow:
1. ✅ **NO EMOJIS** - Pure CSS/SVG art
2. ✅ **Full-Screen** - 100vw x 100vh coverage
3. ✅ **Professional** - Technical aesthetics
4. ✅ **Themed** - Represents actual cyber threat
5. ✅ **Animated** - Smooth Framer Motion
6. ✅ **Glowing** - Appropriate color glow
7. ✅ **Educational** - Paired with CVE info

### Color Coding
- 🟢 **Green** - Terminal/hacking (brute force, SQL injection)
- 🔴 **Red** - Critical threats (ransomware, privilege escalation)
- 🔵 **Blue** - Social engineering (phishing)
- 🟡 **Yellow** - Exploits (zero-day, cryptojacking)
- 🟣 **Purple** - Network attacks (DDoS)
- ⚫ **Gray** - Automated threats (botnets)

---

## 📊 Entity Selection Matrix

| User Mistake | Trigger Type | Entity | Color |
|-------------|-------------|--------|-------|
| Weak password | `weak_password` | BruteForceEntity | Green |
| Disabled firewall | `firewall_disabled` | RansomwareDemon | Red |
| Clicked phishing | `suspicious_email` | PhishingHorror | Blue |
| Unpatched software | `unpatched_vulnerability` | ZeroDayExploit | Yellow |
| Unsecured API | `unsecured_api` | SQLInjectionTentacles | Green |
| Exposed wallet | `exposed_wallet` | CryptojackerGhost | Yellow |
| Admin privileges | `admin_privileges` | PrivilegeEscalationNightmare | Red |
| XSS vulnerability | `xss_attack` | BotnetZombies | Gray |
| Missing CSRF token | `csrf_token_missing` | DDoSFlood | Purple |

---

## 🎬 Animation Patterns

### Entry Animations
- **BruteForceEntity**: Fade in with binary rain
- **RansomwareDemon**: Scale up with rotation
- **PhishingHorror**: Mask peels away
- **DDoSFlood**: Faces flood from top
- **ZeroDayExploit**: Glitch in from nowhere
- **BotnetZombies**: Rise from bottom
- **SQLInjectionTentacles**: Tentacles wrap from sides
- **CryptojackerGhost**: Float in with fade
- **PrivilegeEscalationNightmare**: Grow exponentially

### Exit Animations
- All entities: Fade out after 2 seconds
- Educational content: Fade in after entity exits
- Smooth transitions with AnimatePresence

---

## ✅ Quality Checklist

For each entity:
- [ ] NO EMOJIS used
- [ ] Full-screen coverage
- [ ] Appropriate color scheme
- [ ] Smooth animations
- [ ] Represents cyber threat
- [ ] Paired with CVE info
- [ ] Professional appearance
- [ ] Genuinely scary

---

## 🎉 Result

9 professional, terrifying, educational horror entities that make cybersecurity lessons unforgettable.

**NO EMOJIS. PURE CSS/SVG. MAXIMUM IMPACT.**
