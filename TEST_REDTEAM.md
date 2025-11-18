# 🧪 Red Team Room Testing Guide

## Quick Test

### 1. Restart Server
```bash
cd server
npm start
```

### 2. Test Red Team Mode

1. Navigate to mansion
2. Click "Red Team vs Blue Team" room
3. Click "Red Team" button
4. Select difficulty (easy/medium/hard)
5. Read the scenario
6. Type the action keyword (shown in hint)
7. Click "Execute Action"
8. Verify:
   - ✅ Success message appears
   - ✅ Next step loads
   - ✅ Progress updates
   - ✅ Final score displays

### 3. Test Blue Team Mode

1. Click "Back to Selection"
2. Click "Blue Team" button
3. Read the incident logs
4. Enter 3 defense actions
5. Click "Deploy Defense"
6. Verify:
   - ✅ Score percentage shows
   - ✅ Points awarded
   - ✅ Correct actions revealed
   - ✅ Success/failure message

## Example Actions

### Red Team (Easy - Port Scan)
- Step 1: Type "scan"
- Step 2: Type "identify"
- Step 3: Type "exploit"

### Red Team (Medium - SQL Injection)
- Step 1: Type "discover"
- Step 2: Type "inject"
- Step 3: Type "extract"

### Blue Team (Brute Force Attack)
- Action 1: "Block IP"
- Action 2: "Reset account"
- Action 3: "Investigate escalation"

## Expected Behavior

### Red Team Success
```
✅ Correct action!
→ Next step loads
→ Combo counter increases
→ Final: "Attack completed successfully!"
→ Points: 35 + speed bonus
```

### Red Team Failure
```
❌ Expected: [action keyword]
→ Hint displayed
→ Combo resets to 0
→ Can retry same step
```

### Blue Team Success (80%+)
```
✅ Excellent defense!
→ Score: 80-100%
→ Points: 48-60 + speed bonus
→ Correct actions shown
```

### Blue Team Partial (60-79%)
```
⚠️ Good defense!
→ Score: 60-79%
→ Points: 36-47 + speed bonus
→ Correct actions shown
```

### Blue Team Failure (<60%)
```
❌ Defense needs improvement
→ Score: 0-59%
→ Points: 0-35
→ Correct actions shown
```

## Troubleshooting

### Room Not Loading
- Check server is running on port 3000
- Check browser console for errors
- Verify JWT token in localStorage

### Actions Not Submitting
- Check network tab for 404 errors
- Verify endpoints: `/api/redteam/scenario/red/submit`
- Check authentication token

### Scenarios Not Generating
- Check server console for errors
- Verify `redTeamGenerator.js` is working
- Check activeScenarios Map

## API Endpoints

```
GET  /api/redteam/scenario/red?difficulty=medium
POST /api/redteam/scenario/red/submit
GET  /api/redteam/scenario/blue
POST /api/redteam/scenario/blue/submit
GET  /api/redteam/stats
```

## Success Criteria

✅ Red Team scenarios load
✅ Actions can be submitted
✅ Multi-step progression works
✅ Blue Team scenarios load
✅ Defense actions can be submitted
✅ Scoring works correctly
✅ Speed bonuses apply
✅ Results display properly

## 🎯 Ready to Test!

The Red Team room should now be fully functional. Try both modes and all difficulty levels!
