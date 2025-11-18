# 🧪 HauntHub Testing Guide

## ✅ FIXES APPLIED

### What Was Fixed:
1. ✅ **Simplified password validation** - Now only requires 8+ characters
2. ✅ **Added console logging** - Better debugging in browser and server
3. ✅ **Improved error messages** - More helpful feedback to users
4. ✅ **Added password hint** - Shows requirements on registration page

---

## 🚀 HOW TO TEST

### Step 1: Start the Backend
```bash
cd server
npm run dev
```

**Expected output:**
```
🎃 HauntHub server running on port 3000
```

### Step 2: Start the Frontend (New Terminal)
```bash
npm run dev
```

**Expected output:**
```
VITE v5.0.8  ready in XXX ms
➜  Local:   http://localhost:5173/
```

### Step 3: Test Registration

1. **Open browser:** http://localhost:5173
2. **Click:** "Sign In" button
3. **Click:** "Don't have an account? Register here"
4. **Fill in the form:**
   - Name: `Ghost Hunter`
   - Email: `test@haunthub.com`
   - Password: `password123` (8+ characters, simple!)
   - Confirm Password: `password123`
5. **Click:** "Create Account"

**What to check:**
- ✅ No errors appear
- ✅ Redirects to mansion page
- ✅ User info shows in top-right corner
- ✅ Browser console shows: "✅ Registration successful!"
- ✅ Server console shows: "✅ User created successfully"

### Step 4: Test Logout

1. **Click:** Logout button (top-right)
2. **Verify:** Redirected to home page

### Step 5: Test Login

1. **Click:** "Sign In" button
2. **Fill in the form:**
   - Email: `test@haunthub.com`
   - Password: `password123`
3. **Click:** "Enter the Mansion"

**What to check:**
- ✅ No errors appear
- ✅ Redirects to mansion page
- ✅ User info restored
- ✅ Browser console shows: "✅ Login successful!"
- ✅ Server console shows: "✅ Login successful"

### Step 6: Test Game Rooms

1. **In mansion:** Click "Phishing Crypt"
2. **Verify:** Loads email challenge
3. **Select:** An answer
4. **Click:** "Submit Answer"
5. **Verify:** Shows result and points

**Repeat for Network Chamber**

---

## 🐛 DEBUGGING

### If Registration Fails:

**Check Browser Console (F12):**
```
❌ Registration failed: [error message]
```

**Check Server Console:**
```
❌ Registration error: [error details]
```

**Common Issues:**
1. **"Email already registered"**
   - Solution: Use a different email or restart server

2. **"Network Error"**
   - Solution: Make sure backend is running
   - Check: http://localhost:3000/health

3. **"Validation failed"**
   - Solution: Check password is 8+ characters
   - Check: All fields are filled

### If Login Fails:

**Check Browser Console:**
```
❌ Login failed: [error message]
```

**Check Server Console:**
```
❌ User not found: [email]
OR
❌ Invalid password for: [email]
```

**Common Issues:**
1. **"Invalid credentials"**
   - Solution: Make sure you registered first
   - Solution: Check email/password are correct

2. **"User not found"**
   - Solution: Register the account first
   - Note: Server restart clears all users (mock DB)

---

## 📊 WHAT TO LOOK FOR

### Browser Console (F12 → Console)
```
✅ Good signs:
🔐 Attempting login for: test@haunthub.com
✅ Login successful! {id: "...", name: "...", ...}

❌ Bad signs:
❌ Login failed: Error: Network Error
❌ Registration failed: Error: Request failed with status code 400
```

### Server Console
```
✅ Good signs:
📝 Registration attempt: { name: 'Ghost Hunter', email: 'test@haunthub.com' }
✅ User created successfully: abc-123-def
📊 Total users: 1

❌ Bad signs:
❌ Email already exists: test@haunthub.com
❌ Registration error: [error details]
```

### Network Tab (F12 → Network)
```
✅ Good signs:
POST /api/auth/register → Status: 201 Created
POST /api/auth/login → Status: 200 OK

❌ Bad signs:
POST /api/auth/register → Status: 400 Bad Request
POST /api/auth/login → Status: 401 Unauthorized
POST /api/auth/register → Status: 500 Internal Server Error
```

---

## 🎯 COMPLETE TEST CHECKLIST

### Registration Flow
- [ ] Navigate to registration page
- [ ] Fill in all fields
- [ ] Submit form
- [ ] No errors appear
- [ ] Redirects to mansion
- [ ] User info displays
- [ ] Console shows success

### Login Flow
- [ ] Navigate to login page
- [ ] Enter credentials
- [ ] Submit form
- [ ] No errors appear
- [ ] Redirects to mansion
- [ ] User info displays
- [ ] Console shows success

### Logout Flow
- [ ] Click logout button
- [ ] Redirects to home
- [ ] User info cleared
- [ ] Can't access protected routes

### Protected Routes
- [ ] Can't access /mansion without login
- [ ] Can't access /room/phishing without login
- [ ] Can't access /room/network without login
- [ ] Redirects to login page

### Game Functionality
- [ ] Phishing room loads
- [ ] Can select answer
- [ ] Can submit answer
- [ ] Shows result
- [ ] Awards points
- [ ] Network room loads
- [ ] Can analyze traffic
- [ ] Shows result
- [ ] Awards points

### Leaderboard
- [ ] Shows in mansion
- [ ] Displays user scores
- [ ] Updates after challenges
- [ ] Shows correct rankings

---

## 🔍 ADVANCED DEBUGGING

### Check Local Storage
1. Open DevTools (F12)
2. Go to Application tab
3. Click Local Storage → http://localhost:5173
4. Look for `authToken`
5. Should see a JWT token string

### Check API Directly
Use browser or Postman:

**Health Check:**
```
GET http://localhost:3000/health
Expected: {"status":"ok","timestamp":"..."}
```

**Register:**
```
POST http://localhost:3000/api/auth/register
Body: {
  "name": "Test User",
  "email": "test2@test.com",
  "password": "password123"
}
Expected: {"token":"...","user":{...}}
```

**Login:**
```
POST http://localhost:3000/api/auth/login
Body: {
  "email": "test2@test.com",
  "password": "password123"
}
Expected: {"token":"...","user":{...}}
```

---

## 💡 TIPS

1. **Use simple passwords for testing:** `password123`, `test1234`, etc.
2. **Check both consoles:** Browser AND server
3. **Restart server if users disappear:** Mock database resets
4. **Clear browser cache if issues persist**
5. **Use different emails for multiple tests**

---

## 🎃 SUCCESS CRITERIA

You know it's working when:
- ✅ Can register new account
- ✅ Can login with credentials
- ✅ Can access mansion
- ✅ Can play game rooms
- ✅ Points are awarded
- ✅ Leaderboard updates
- ✅ Can logout
- ✅ No console errors

---

**Ready to test!** 👻
