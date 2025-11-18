# 🎃 START HERE - Fix Your 404 Error

## ⚠️ THE PROBLEM

You're getting **404 errors** because the **backend server is not running**!

---

## ✅ THE SOLUTION (3 Easy Steps)

### Step 1: Open Terminal 1 - Start Backend

```bash
cd server
npm run dev
```

**Wait for this message:**
```
🎃 HauntHub server running on port 3000
```

**Keep this terminal open!**

---

### Step 2: Open Terminal 2 - Start Frontend

```bash
npm run dev
```

**Wait for this message:**
```
VITE v5.0.8  ready in XXX ms
➜  Local:   http://localhost:5173/
```

**Keep this terminal open!**

---

### Step 3: Open Browser

Go to: **http://localhost:5173**

Now try to register:
- Email: `test@haunthub.com`
- Password: `password123`

**It should work now!** ✅

---

## 🚀 EVEN EASIER - Use the Script

Just double-click: **`start-dev.bat`**

It will:
1. Kill any old processes on port 3000
2. Start backend automatically
3. Start frontend automatically
4. Open two terminal windows

Wait 10 seconds, then open: http://localhost:5173

---

## 🔍 VERIFY IT'S WORKING

Run: **`check-servers.bat`**

You should see:
```
✅ Backend is running on port 3000
✅ Frontend is running on port 5173
```

---

## 🐛 STILL NOT WORKING?

### Check 1: Is backend running?
```bash
curl http://localhost:3000/health
```

**Should return JSON:**
```json
{"status":"ok","timestamp":"..."}
```

**NOT HTML!** If you see HTML, backend isn't running.

### Check 2: Are both terminals open?

You need **TWO terminals**:
- Terminal 1: Backend (in `server/` folder)
- Terminal 2: Frontend (in root folder)

### Check 3: Check for errors

Look at both terminal windows for error messages.

---

## 📞 QUICK HELP

| Problem | Solution |
|---------|----------|
| Port 3000 in use | Run `start-dev.bat` (it kills old processes) |
| Backend won't start | `cd server && npm install && npm run dev` |
| Frontend won't start | `npm install && npm run dev` |
| Still 404 errors | Backend is not running - check Terminal 1 |

---

## ✅ SUCCESS CHECKLIST

- [ ] Terminal 1 shows: "🎃 HauntHub server running on port 3000"
- [ ] Terminal 2 shows: "Local: http://localhost:5173/"
- [ ] `curl http://localhost:3000/health` returns JSON
- [ ] Browser shows HauntHub at http://localhost:5173
- [ ] Can register without 404 error

---

## 🎯 NEXT STEPS

Once both servers are running:

1. **Register:** http://localhost:5173/register
2. **Login:** http://localhost:5173/login
3. **Play:** Enter the mansion and try the game rooms!

---

**Remember: You need BOTH servers running at the same time!** 🚀👻
