# 🔧 PORT CONFLICT - FIXED!

## 🚨 PROBLEM IDENTIFIED

**The Issue:** Your `vite.config.ts` was set to use port 3000!

```typescript
// WRONG - This was the problem:
server: {
  port: 3000,  // ❌ Conflicts with backend!
}
```

This caused:
- Frontend grabbed port 3000 first
- Backend couldn't start on port 3000
- Result: 404 errors

---

## ✅ SOLUTION APPLIED

**Fixed `vite.config.ts` to use port 5173:**

```typescript
// CORRECT - Now fixed:
server: {
  port: 5173,  // ✅ Frontend on 5173, backend on 3000
}
```

---

## 🚀 HOW TO START NOW

### Option 1: Use the Fix Script (Easiest)

```bash
fix-and-start.bat
```

This will:
1. Kill all processes on port 3000 and 5173
2. Start backend on port 3000
3. Wait for backend to be ready
4. Start frontend on port 5173

**Wait 10 seconds, then open:** http://localhost:5173

---

### Option 2: Manual Start

**Step 1: Kill existing processes**
```bash
# Kill anything on port 3000
netstat -ano | findstr :3000
taskkill /F /PID <PID>

# Kill anything on port 5173
netstat -ano | findstr :5173
taskkill /F /PID <PID>
```

**Step 2: Start backend FIRST**
```bash
cd server
npm run dev
```
Wait for: `🎃 HauntHub server running on port 3000`

**Step 3: Start frontend SECOND (new terminal)**
```bash
npm run dev
```
Wait for: `Local: http://localhost:5173/`

**Step 4: Open browser**
```
http://localhost:5173
```

---

## 🔍 VERIFY IT'S FIXED

### Check 1: Backend on Port 3000
```bash
curl http://localhost:3000/health
```
**Should return JSON:** `{"status":"ok",...}`

### Check 2: Frontend on Port 5173
Open: http://localhost:5173
**Should show:** HauntHub home page

### Check 3: Ports are Correct
```bash
netstat -ano | findstr :3000
# Should show backend process

netstat -ano | findstr :5173
# Should show frontend process
```

---

## 📊 CORRECT PORT ASSIGNMENT

| Service | Port | URL |
|---------|------|-----|
| Backend API | 3000 | http://localhost:3000 |
| Frontend | 5173 | http://localhost:5173 |

---

## 🧪 TEST REGISTRATION

Once both servers are running on correct ports:

1. Open: http://localhost:5173
2. Click: "Sign In" → "Register here"
3. Fill in:
   - Name: Test User
   - Email: test@haunthub.com
   - Password: password123
4. Click: "Create Account"

**Should work now!** ✅

---

## 🎯 WHAT WAS CHANGED

### File: `vite.config.ts`
```diff
  server: {
-   port: 3000,
+   port: 5173,
  },
```

### Why This Fixes It:
- Frontend now uses port 5173 (standard Vite port)
- Backend can use port 3000 (as configured)
- No more port conflicts!
- API calls work correctly

---

## 📝 IMPORTANT NOTES

1. **Always start backend FIRST**
   - Backend needs port 3000
   - If frontend starts first, it might grab port 3000

2. **Use the fix script**
   - `fix-and-start.bat` handles everything
   - Kills old processes
   - Starts in correct order

3. **Check terminal output**
   - Backend should say: "port 3000"
   - Frontend should say: "port 5173"

---

## 🐛 TROUBLESHOOTING

### Problem: Frontend still on port 3000

**Solution:**
1. Stop all servers (Ctrl+C in both terminals)
2. Run `fix-and-start.bat`
3. Or manually kill processes and restart

### Problem: Backend won't start

**Check:**
```bash
netstat -ano | findstr :3000
```
If something is there, kill it:
```bash
taskkill /F /PID <PID>
```

### Problem: Frontend won't start

**Check:**
```bash
netstat -ano | findstr :5173
```
If something is there, kill it:
```bash
taskkill /F /PID <PID>
```

---

## ✅ SUCCESS INDICATORS

**Backend Terminal:**
```
🎃 HauntHub server running on port 3000
```

**Frontend Terminal:**
```
VITE v5.0.8  ready in XXX ms
➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

**Browser:**
- Opens http://localhost:5173
- Shows HauntHub home page
- Registration works without 404 errors

---

## 🎉 SUMMARY

**Problem:** Vite config was set to port 3000  
**Solution:** Changed to port 5173  
**Result:** No more port conflicts!  

**To start:**
```bash
fix-and-start.bat
```

**Then open:**
```
http://localhost:5173
```

**Everything should work now!** 🚀👻
