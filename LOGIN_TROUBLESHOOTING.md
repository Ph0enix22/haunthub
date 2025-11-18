# 🔐 Login Credentials Validation Failed - Troubleshooting

## 🚨 COMMON CAUSES

### 1. **Password Too Short**
**Requirement:** Password must be at least 8 characters

**Examples:**
- ❌ `test123` (7 characters) - TOO SHORT
- ❌ `pass` (4 characters) - TOO SHORT
- ✅ `password123` (11 characters) - GOOD
- ✅ `test1234` (8 characters) - GOOD

### 2. **Invalid Email Format**
**Requirement:** Must be a valid email address

**Examples:**
- ❌ `test` - Missing @ and domain
- ❌ `test@` - Missing domain
- ❌ `test@test` - Missing TLD
- ✅ `test@test.com` - GOOD
- ✅ `user@haunthub.com` - GOOD

### 3. **User Doesn't Exist (Login)**
**Issue:** Trying to login before registering

**Solution:** Register first, then login

### 4. **Wrong Password (Login)**
**Issue:** Password doesn't match what was registered

**Solution:** Use the exact same password you registered with

---

## ✅ STEP-BY-STEP FIX

### Step 1: Register a New Account

**Go to:** http://localhost:5173/register

**Fill in:**
```
Name:     Test User
Email:    test@haunthub.com
Password: password123
Confirm:  password123
```

**Click:** "Create Account"

**Expected:** Redirects to mansion (no errors)

---

### Step 2: If Registration Fails

**Check Browser Console (F12):**
- Look for error messages
- Check what the API returned

**Check Server Console:**
- Look for validation errors
- Check if user was created

**Common Issues:**

#### A. "Email already registered"
**Solution:** Use a different email or restart server (clears mock database)

#### B. "Validation failed"
**Check the details:**
```json
{
  "error": "Validation failed",
  "details": [
    {
      "path": ["password"],
      "message": "Password must be at least 8 characters"
    }
  ]
}
```
**Solution:** Make password longer (8+ characters)

#### C. "Password must be at least 8 characters"
**Solution:** Use a password with 8 or more characters

---

### Step 3: Login with Same Credentials

**Go to:** http://localhost:5173/login

**Fill in:**
```
Email:    test@haunthub.com
Password: password123
```

**Click:** "Enter the Mansion"

**Expected:** Redirects to mansion

---

## 🔍 DEBUGGING STEPS

### Check 1: Are Both Servers Running?

```bash
# Check backend
curl http://localhost:3000/health

# Check frontend
# Open: http://localhost:5173
```

### Check 2: What's the Exact Error?

**Open Browser Console (F12):**
```javascript
// Look for error messages like:
❌ Registration failed: Validation failed
❌ Login failed: Invalid credentials
❌ Network Error
```

**Check Server Console:**
```
📝 Registration attempt: { name: 'Test', email: 'test@haunthub.com' }
❌ Email already exists: test@haunthub.com
OR
✅ User created successfully: abc-123-def
```

### Check 3: Test API Directly

**Test Registration:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test2@test.com\",\"password\":\"password123\"}"
```

**Expected Response:**
```json
{
  "token": "eyJhbGc...",
  "user": {
    "id": "...",
    "name": "Test User",
    "email": "test2@test.com",
    "score": 0,
    "level": 1
  }
}
```

**Test Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test2@test.com\",\"password\":\"password123\"}"
```

---

## 🎯 QUICK SOLUTIONS

### Solution 1: Use Simple Test Credentials

**For Registration:**
```
Name:     Test
Email:    test@test.com
Password: password123
Confirm:  password123
```

### Solution 2: Restart Server (Clears Users)

If you get "Email already registered":

```bash
# Stop backend (Ctrl+C in server terminal)
# Start again
cd server
npm run dev
```

This clears the mock database (all users deleted).

### Solution 3: Check Password Length

Make sure password is **8 or more characters**:
- ✅ `password123` (11 chars)
- ✅ `test1234` (8 chars)
- ✅ `12345678` (8 chars)
- ❌ `test123` (7 chars)

### Solution 4: Check Email Format

Make sure email has `@` and domain:
- ✅ `test@test.com`
- ✅ `user@example.com`
- ❌ `test`
- ❌ `test@`

---

## 📊 VALIDATION REQUIREMENTS

### Registration:
```
Name:     2+ characters
Email:    Valid email format (user@domain.com)
Password: 8+ characters
Confirm:  Must match password
```

### Login:
```
Email:    Valid email format
Password: 8+ characters
```

---

## 🐛 COMMON ERROR MESSAGES

### "Validation failed"
**Cause:** Input doesn't meet requirements
**Solution:** Check password length (8+) and email format

### "Email already registered"
**Cause:** User already exists with that email
**Solution:** Use different email or restart server

### "Invalid credentials"
**Cause:** Email not found OR wrong password
**Solution:** Make sure you registered first, use correct password

### "Network Error"
**Cause:** Backend not running
**Solution:** Start backend with `cd server && npm run dev`

---

## ✅ WORKING EXAMPLE

### Step-by-Step Success:

1. **Start Backend:**
   ```bash
   cd server
   npm run dev
   ```
   Wait for: `🎃 HauntHub server running on port 3000`

2. **Start Frontend:**
   ```bash
   npm run dev
   ```
   Wait for: `Local: http://localhost:5173/`

3. **Register:**
   - Go to: http://localhost:5173/register
   - Name: `Test User`
   - Email: `test@haunthub.com`
   - Password: `password123`
   - Confirm: `password123`
   - Click: "Create Account"
   - **Result:** Redirects to mansion ✅

4. **Logout:**
   - Click logout button (top-right)

5. **Login:**
   - Go to: http://localhost:5173/login
   - Email: `test@haunthub.com`
   - Password: `password123`
   - Click: "Enter the Mansion"
   - **Result:** Redirects to mansion ✅

---

## 🔧 RESET EVERYTHING

If nothing works, reset:

```bash
# 1. Stop all servers (Ctrl+C in both terminals)

# 2. Kill any processes on ports
netstat -ano | findstr :3000
taskkill /F /PID <PID>

netstat -ano | findstr :5173
taskkill /F /PID <PID>

# 3. Start fresh
fix-and-start.bat

# 4. Wait 10 seconds

# 5. Open: http://localhost:5173

# 6. Register with:
#    Email: test@haunthub.com
#    Password: password123
```

---

## 📝 CHECKLIST

Before trying to login:

- [ ] Backend is running on port 3000
- [ ] Frontend is running on port 5173
- [ ] Password is 8+ characters
- [ ] Email has valid format (user@domain.com)
- [ ] You registered first (for login)
- [ ] Using same password you registered with
- [ ] No errors in browser console
- [ ] No errors in server console

---

## 🆘 STILL NOT WORKING?

**Share these details:**

1. **Exact error message** (from browser console)
2. **Server console output** (what backend shows)
3. **Credentials you're using** (email format, password length)
4. **Are you registering or logging in?**
5. **Did registration work?**

**Check these files:**
- Browser Console (F12 → Console)
- Server Terminal (where you ran `npm run dev`)
- Network Tab (F12 → Network → look for failed requests)

---

**Most common issue:** Password too short (less than 8 characters)

**Quick test:** Use `password123` (11 characters) ✅
