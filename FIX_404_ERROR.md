# 🔧 Fix 404 Error - Backend Not Running

## 🚨 PROBLEM IDENTIFIED

**Error:** `Request failed with status code 404`

**Root Causes:**
1. ❌ The backend server is NOT running
2. ❌ Frontend was configured to use port 3000 (conflicting with backend)

**FIXED:** Changed `vite.config.ts` to use port 5173 ✅

**What's happening:**
- Port 3000 is being used by the frontend (Vite)
- Backend should be on port 3000
- Frontend should be on port 5173
- They're conflicting!

---

## ✅ SOLUTION

### Step 1: Stop All Servers

Close any terminals running `npm run dev`

### Step 2: Start Backend FIRST

```bash
cd server
npm run dev
```

**Expected output:**
```
🎃 HauntHub server running on port 3000
```

**If you see an error about port 3000 being in use:**
```bash
# Windows - Kill process on port 3000
netstat -ano | findstr :3000
# Note the PID (last column)
taskkill /PID <PID> /F
```

### Step 3: Start Frontend SECOND (New Terminal)

```bash
# Make sure you're in the root directory (not server/)
npm run dev
```

**Expected output:**
```
VITE v5.0.8  ready in XXX ms
➜  Local:   http://localhost:5173/
```

### Step 4: Verify Backend is Working

Open browser or use curl:
```bash
curl http://localhost:3000/health
```

**Expected response:**
```json
{"status":"ok","timestamp":"2025-11-12T..."}
```

**NOT this (HTML from Vite):**
```html
<!doctype html>
<html lang="en">
```

---

## 🎯 CORRECT SETUP

### Terminal 1 - Backend
```bash
cd server
npm run dev
```
**Port:** 3000  
**URL:** http://localhost:3000

### Terminal 2 - Frontend
```bash
npm run dev
```
**Port:** 5173  
**URL:** http://localhost:5173

---

## 🧪 TEST IT WORKS

### Test 1: Backend Health Check
```bash
curl http://localhost:3000/health
```
Should return JSON: `{"status":"ok",...}`

### Test 2: Frontend Loads
Open browser: http://localhost:5173
Should see HauntHub home page

### Test 3: Registration
1. Go to http://localhost:5173/register
2. Fill in form
3. Check browser console (F12)
4. Should see: `📝 Attempting registration for: ...`
5. Check server terminal
6. Should see: `📝 Registration attempt: ...`

---

## 🐛 TROUBLESHOOTING

### Problem: Port 3000 already in use

**Solution:**
```bash
# Find what's using port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F

# Or change backend port
# Edit server/.env:
PORT=3001

# Then update frontend .env:
VITE_API_URL=http://localhost:3001/api
```

### Problem: Backend won't start

**Check:**
1. Are you in the `server` directory?
2. Did you run `npm install` in server directory?
3. Check for errors in terminal

**Solution:**
```bash
cd server
npm install
npm run dev
```

### Problem: Frontend can't connect

**Check:**
1. Is backend running? (check terminal)
2. Is backend on port 3000? (check server/.env)
3. Is frontend .env correct?

**Solution:**
```bash
# Check backend is running
curl http://localhost:3000/health

# Check frontend .env
cat .env
# Should show: VITE_API_URL=http://localhost:3000/api
```

---

## 📋 CHECKLIST

Before trying to register/login:

- [ ] Backend server is running (Terminal 1)
- [ ] Backend is on port 3000
- [ ] Backend health check works: `curl http://localhost:3000/health`
- [ ] Frontend is running (Terminal 2)
- [ ] Frontend is on port 5173
- [ ] Browser shows HauntHub at http://localhost:5173
- [ ] No errors in either terminal

---

## 🎯 QUICK FIX SCRIPT

Save this as `start-servers.bat`:

```batch
@echo off
echo Killing any processes on port 3000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do taskkill /F /PID %%a 2>nul

echo.
echo Starting backend server...
start "HauntHub Backend" cmd /k "cd server && npm run dev"

timeout /t 5 /nobreak > nul

echo.
echo Starting frontend...
start "HauntHub Frontend" cmd /k "npm run dev"

echo.
echo Both servers starting...
echo Backend: http://localhost:3000
echo Frontend: http://localhost:5173
echo.
pause
```

Then just run: `start-servers.bat`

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
```

**Browser Console (when registering):**
```
📝 Attempting registration for: test@test.com
✅ Registration successful! {id: "...", name: "...", ...}
```

**Server Console (when registering):**
```
📝 Registration attempt: { name: 'Test', email: 'test@test.com' }
✅ User created successfully: abc-123-def
📊 Total users: 1
```

---

## 🎃 READY TO TEST

Once both servers are running correctly:

1. Open http://localhost:5173
2. Click "Sign In" → "Register here"
3. Fill in:
   - Name: Test User
   - Email: test@haunthub.com
   - Password: password123
4. Click "Create Account"
5. Should redirect to mansion!

---

**The key is: Backend MUST be running on port 3000 FIRST!** 🚀
