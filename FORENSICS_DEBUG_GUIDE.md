# 🔍 Forensics Lab - Debugging Guide

## Quick Test Checklist

### 1. Backend Server Running?
```bash
# Check if server is running
curl http://localhost:3000/health

# Should return: {"status":"ok","timestamp":"..."}
```

### 2. Forensics API Working?
```bash
# Test the forensics endpoint
curl http://localhost:3000/api/forensics/case?difficulty=medium

# Should return JSON with success:true and case data
```

### 3. Frontend Running?
- Frontend should be on `http://localhost:5173` or `http://localhost:5174`
- Check browser console (F12) for errors

## Common Issues & Solutions

### Issue: "No Case Loaded" Error

**Symptoms:**
- Page loads but shows "No Case Loaded" message
- Console shows fetch errors

**Solutions:**

1. **Backend not running:**
   ```bash
   cd server
   npm run dev
   ```

2. **Wrong port:**
   - Check if backend is on port 3000
   - Check `server/index.js` PORT setting

3. **CORS error:**
   - Check browser console for CORS errors
   - Verify `server/index.js` has your frontend URL in CORS config:
   ```javascript
   app.use(cors({
     origin: ['http://localhost:5173', 'http://localhost:5174'],
     credentials: true,
   }));
   ```

4. **Network error:**
   - Check if firewall is blocking localhost connections
   - Try using `127.0.0.1` instead of `localhost`

### Issue: API Returns 404

**Symptoms:**
- Console shows 404 error for `/api/forensics/case`

**Solutions:**

1. **Route not registered:**
   - Check `server/index.js` has:
   ```javascript
   import forensicsRoutes from './routes/forensics.js';
   app.use('/api/forensics', forensicsRoutes);
   ```

2. **Server needs restart:**
   - Stop server (Ctrl+C)
   - Start again: `npm run dev`

### Issue: Loading Forever

**Symptoms:**
- Spinner shows indefinitely
- No error in console

**Solutions:**

1. **Check browser console:**
   - Open DevTools (F12)
   - Look for console.log messages starting with 🔍, 📡, 📦
   - These show the loading progress

2. **API timeout:**
   - Check if backend is responding slowly
   - Test API directly with curl

3. **JavaScript error:**
   - Check console for red error messages
   - Look for syntax errors in ForensicsRoom.tsx

## Browser Console Debugging

When the page loads, you should see these console messages:

```
🔍 Loading forensics case with difficulty: medium
📡 Response status: 200
📦 Received data: {success: true, case: {...}}
✅ Case loaded successfully: 🔍 The Midnight Breach
```

If you see:
- `❌ Error loading case:` - API call failed
- `⚠️ API returned success=false` - API returned error
- `🔄 Falling back to local case generation` - Using offline mode

## Testing the Full Stack

### Test 1: Backend Health
```bash
curl http://localhost:3000/health
```
Expected: `{"status":"ok","timestamp":"..."}`

### Test 2: Forensics API
```bash
curl http://localhost:3000/api/forensics/case?difficulty=easy
```
Expected: JSON with `success: true` and case data

### Test 3: Frontend Connection
1. Open browser to `http://localhost:5173/forensics`
2. Open DevTools (F12) → Console tab
3. Look for the 🔍 emoji messages
4. Should see case title appear

## Manual Fallback Mode

If the API isn't working, you can use offline mode:

1. Click "📁 Use Offline Mode" button
2. This loads a hardcoded case from the frontend
3. All features work except:
   - Evidence analysis (Deep Scan)
   - Multiple case types
   - Difficulty selection

## Port Conflicts

If port 3000 is already in use:

1. **Find what's using port 3000:**
   ```bash
   # Windows
   netstat -ano | findstr :3000
   
   # Kill the process
   taskkill /PID <PID> /F
   ```

2. **Or change the port:**
   - Edit `server/.env` or `server/index.js`
   - Change `PORT=3000` to `PORT=3001`
   - Update frontend API calls to use new port

## Still Not Working?

1. **Clear browser cache:**
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

2. **Check all files exist:**
   - `server/routes/forensics.js` ✓
   - `server/services/forensicsGenerator.js` ✓
   - `src/pages/ForensicsRoom.tsx` ✓

3. **Restart everything:**
   ```bash
   # Stop both servers
   # Then restart backend
   cd server
   npm run dev
   
   # In another terminal, restart frontend
   npm run dev
   ```

4. **Check for TypeScript errors:**
   - Look at the terminal running the frontend
   - Fix any compilation errors

## Success Indicators

✅ Backend console shows: `🎃 HauntHub server running on port 3000`
✅ API test returns valid JSON
✅ Browser console shows: `✅ Case loaded successfully`
✅ Page displays case title and evidence
✅ No red errors in browser console

## Need More Help?

Check these files for implementation details:
- Backend API: `server/routes/forensics.js`
- Case Generator: `server/services/forensicsGenerator.js`
- Frontend: `src/pages/ForensicsRoom.tsx`
- Enhancement docs: `FORENSICS_LAB_ENHANCED.md`
