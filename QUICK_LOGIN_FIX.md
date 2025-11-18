# 🔐 Quick Login Fix

## ⚠️ "Invalid Credentials" Error

This means either:
1. **You haven't registered yet** - Register first!
2. **Wrong password** - Password is case-sensitive
3. **User doesn't exist** - Server was restarted (mock database cleared)

---

## ✅ SOLUTION

### Option 1: Register a New Account

**Go to:** http://localhost:5173/register

**Use these exact credentials:**
```
Name:     Test User
Email:    test@haunthub.com
Password: password123
Confirm:  password123
```

**Click:** "Create Account"

**Should:** Redirect to mansion ✅

---

### Option 2: If You Already Registered

**Try logging in with the EXACT same credentials you used to register.**

**Remember:**
- Email must match exactly
- Password is case-sensitive
- Password must be 8+ characters

---

## 🧪 TEST REGISTRATION

### Step 1: Make Sure Servers Are Running

**Backend:**
```bash
cd server
npm run dev
```
Wait for: `🎃 HauntHub server running on port 3000`

**Frontend:**
```bash
npm run dev
```
Wait for: `Local: http://localhost:5173/`

---

### Step 2: Register

1. Open: http://localhost:5173/register
2. Fill in:
   ```
   Name:     Test User
   Email:    test@haunthub.com
   Password: password123
   Confirm:  password123
   ```
3. Click "Create Account"
4. Should redirect to mansion

---

### Step 3: If Registration Fails

**Check Browser Console (F12):**
- Look for error messages

**Check Server Console:**
- Look for validation errors

**Common Issues:**

#### "Email already registered"
**Solution:** Use a different email OR restart server (clears users)

#### "Validation failed"
**Solution:** Make sure password is 8+ characters

---

## 🔄 RESET EVERYTHING

If nothing works, reset:

```bash
# 1. Stop both servers (Ctrl+C)

# 2. Restart backend
cd server
npm run dev

# 3. Restart frontend (new terminal)
npm run dev

# 4. Register fresh
# Go to: http://localhost:5173/register
# Use: test@haunthub.com / password123
```

---

## 📝 WORKING CREDENTIALS

**These are guaranteed to work:**

```
Email:    test@haunthub.com
Password: password123
```

**Requirements:**
- Email: Valid format (user@domain.com)
- Password: 8+ characters

---

## 🎯 STEP-BY-STEP SUCCESS

1. **Start Backend:**
   ```bash
   cd server
   npm run dev
   ```

2. **Start Frontend:**
   ```bash
   npm run dev
   ```

3. **Register:**
   - Go to: http://localhost:5173/register
   - Name: `Test User`
   - Email: `test@haunthub.com`
   - Password: `password123`
   - Confirm: `password123`
   - Click "Create Account"

4. **Success!**
   - Should redirect to mansion
   - See 5 rooms available
   - Start playing!

---

## 🐛 STILL GETTING "INVALID CREDENTIALS"?

### Check These:

1. **Did you register first?**
   - You MUST register before you can login
   - Go to /register, not /login

2. **Are both servers running?**
   ```bash
   curl http://localhost:3000/health
   # Should return: {"status":"ok",...}
   ```

3. **Is the password correct?**
   - Password is case-sensitive
   - Must be exactly what you registered with

4. **Did the server restart?**
   - Server restart clears all users (mock database)
   - You need to register again

---

## 💡 QUICK TIP

**Use the same simple credentials every time:**
```
Email:    test@haunthub.com
Password: password123
```

This way you'll always remember them!

---

## ✅ SUCCESS CHECKLIST

- [ ] Backend running on port 3000
- [ ] Frontend running on port 5173
- [ ] Went to /register (not /login)
- [ ] Used valid email format
- [ ] Used 8+ character password
- [ ] Passwords matched
- [ ] No errors in console
- [ ] Redirected to mansion

---

**If you followed these steps, you should be logged in and ready to play!** 🎃👻
