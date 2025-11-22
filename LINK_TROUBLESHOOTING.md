# 🔗 Link Troubleshooting Guide

## Common Issues & Solutions

### Issue 1: "ENTER THE MANSION" Button Not Working
**Symptom**: Clicking the button does nothing or redirects to login

**Cause**: The `/mansion` route is protected and requires authentication

**Solution**: 
1. Click "SIGN IN" button first
2. Login with credentials (or register)
3. Then you'll be able to access the mansion

**Test Credentials** (if you've registered before):
- Email: `test@haunthub.com`
- Password: `password123`

OR register a new account first.

### Issue 2: Page Appears But Is Dark/Blank
**Symptom**: Page loads but shows black screen

**Solution**: Already fixed! The z-index issues have been resolved.

### Issue 3: Navigation Not Working
**Symptom**: Clicking links does nothing

**Possible Causes**:
1. JavaScript not loaded
2. React Router not initialized
3. Browser console errors

**Debug Steps**:
1. Open browser console (F12)
2. Check for errors
3. Verify React is loaded
4. Check network tab for failed requests

### Issue 4: Server Not Running
**Symptom**: API calls fail, can't login

**Solution**:
```bash
# Terminal 1 - Start Backend
cd server
npm run dev

# Terminal 2 - Start Frontend  
npm run dev
```

## Quick Test Checklist

### 1. Check Server Status
- [ ] Backend running on `http://localhost:3000`
- [ ] Frontend running on `http://localhost:5173`
- [ ] No port conflicts

### 2. Test Navigation Flow
- [ ] Home page loads
- [ ] Can click "SIGN IN" → goes to `/login`
- [ ] Can click "New Soul?" → goes to `/register`
- [ ] Can click "← Escape" → goes back to `/`

### 3. Test Authentication
- [ ] Can register new account
- [ ] Can login with credentials
- [ ] Redirects to `/mansion` after login
- [ ] Can access protected routes

### 4. Test Mansion Access
- [ ] Must be logged in first
- [ ] Click "ENTER THE MANSION" from home (if logged in)
- [ ] OR login first, then access mansion
- [ ] Should see 3D mansion scene

## Expected Flow

### For New Users:
```
Home (/) 
  → Click "SIGN IN"
  → Login Page (/login)
  → Click "New Soul? Sign Your Contract Here"
  → Register Page (/register)
  → Fill form & submit
  → Auto-redirect to Mansion (/mansion) ✅
```

### For Existing Users:
```
Home (/)
  → Click "SIGN IN"  
  → Login Page (/login)
  → Enter credentials & submit
  → Auto-redirect to Mansion (/mansion) ✅
```

### Direct Mansion Access (if logged in):
```
Home (/)
  → Click "ENTER THE MANSION"
  → Mansion (/mansion) ✅
```

## Browser Console Commands

### Check if React is loaded:
```javascript
console.log(window.React)
```

### Check current route:
```javascript
console.log(window.location.pathname)
```

### Check for errors:
```javascript
// Look for red errors in console
```

## Common Error Messages

### "Cannot GET /mansion"
**Cause**: Trying to access URL directly without React Router
**Solution**: Always start from home page (`/`)

### "Unauthorized" or redirect to login
**Cause**: Not logged in
**Solution**: Login first

### "Network Error"
**Cause**: Backend server not running
**Solution**: Start backend server

### "404 Not Found"
**Cause**: Route doesn't exist
**Solution**: Check URL spelling

## Testing the Links

### Test 1: Home Page Links
```
1. Go to http://localhost:5173
2. Should see "HAUNTHUB" title
3. Should see two buttons:
   - "ENTER THE MANSION" (red with flames)
   - "SIGN IN" (purple with eye)
4. Click "SIGN IN" → should go to /login ✅
```

### Test 2: Login Page Links
```
1. On /login page
2. Should see "ENTER THE DARKNESS" title
3. Should see two links at bottom:
   - "New Soul? Sign Your Contract Here"
   - "← Escape While You Can"
4. Click "New Soul?" → should go to /register ✅
5. Click "← Escape" → should go to / ✅
```

### Test 3: Register Page Links
```
1. On /register page
2. Should see "SIGN YOUR SOUL" title
3. Should see two links at bottom:
   - "Already Cursed? Enter Here"
   - "← Escape While You Can"
4. Click "Already Cursed?" → should go to /login ✅
5. Click "← Escape" → should go to / ✅
```

### Test 4: After Login
```
1. Login successfully
2. Should auto-redirect to /mansion
3. Should see 3D mansion scene
4. Should see room selector at bottom
5. Should see user stats at top right
```

## If Links Still Don't Work

### Step 1: Clear Browser Cache
```
1. Press Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)
2. Clear cache and cookies
3. Reload page
```

### Step 2: Check Browser Console
```
1. Press F12
2. Go to Console tab
3. Look for errors (red text)
4. Share error messages for debugging
```

### Step 3: Verify Servers Running
```bash
# Check if ports are in use
netstat -ano | findstr :3000  # Backend
netstat -ano | findstr :5173  # Frontend
```

### Step 4: Restart Everything
```bash
# Stop all servers (Ctrl+C)
# Then restart:

# Terminal 1
cd server
npm run dev

# Terminal 2  
npm run dev
```

## Quick Fix Commands

### If you see "Module not found" errors:
```bash
npm install
cd server && npm install
```

### If you see "Port already in use":
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Then restart servers
```

### If React Router not working:
```bash
# Reinstall dependencies
npm install react-router-dom
```

## Status Check

Run these to verify everything:

```bash
# Check if backend is running
curl http://localhost:3000/api/health

# Check if frontend is running  
curl http://localhost:5173

# Check if you can register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"password123"}'
```

## Need More Help?

If links still don't work, please provide:
1. Which specific link/button isn't working
2. What happens when you click it (nothing? error? redirect?)
3. Any error messages in browser console
4. Current URL when issue occurs
5. Whether you're logged in or not

This will help diagnose the exact issue!
