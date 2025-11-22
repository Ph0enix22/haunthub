# Adding Jumpscares to All Rooms

## Rooms to Update

1. ✅ PhishingRoom.tsx - DONE
2. ✅ MalwareRoom.tsx - DONE
3. CryptoRoom.tsx
4. PasswordRoom.tsx
5. NetworkRoom.tsx
6. WebSecRoom.tsx
7. APISecRoom.tsx
8. TerminalRoom.tsx
9. RedTeamRoom.tsx
10. SocialEngRoom.tsx

## Implementation Pattern

### 1. Add Imports
```typescript
import { Jumpscare, useJumpscare } from '../components/JumpscareSystem';
```

### 2. Add Hook in Component
```typescript
const { jumpscareState, triggerJumpscare } = useJumpscare();
```

### 3. Trigger on Wrong Answer
```typescript
if (!response.correct) {
  triggerJumpscare('breach'); // or 'malware', 'ransomware', 'exploit', 'critical'
}
```

### 4. Add Component to JSX
```typescript
<Jumpscare {...jumpscareState} />
```

## Jumpscare Types by Room

- **PhishingRoom**: 'phishing' ✅
- **MalwareRoom**: 'malware' ✅
- **CryptoRoom**: 'breach' (failed decryption)
- **PasswordRoom**: 'breach' (weak password)
- **NetworkRoom**: 'exploit' (network breach)
- **WebSecRoom**: 'exploit' (XSS/SQL injection)
- **APISecRoom**: 'breach' (API vulnerability)
- **TerminalRoom**: 'critical' (command failure)
- **RedTeamRoom**: 'exploit' (attack detected)
- **SocialEngRoom**: 'phishing' (social engineering)

## Status

✅ PhishingRoom - Jumpscare added
✅ MalwareRoom - Jumpscare added
⏳ Remaining 8 rooms - In progress
