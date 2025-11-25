# 🎃 HauntHub Access Guide

## Quick Access Steps

### 1. Check Servers Are Running
Both servers should be running:
- Backend: http://localhost:3000/health (should show `{"status":"ok"}`)
- Frontend: http://localhost:5173 (should show HauntHub home page)

### 2. Access the Application

**Option A: Direct URL**
```
http://localhost:5173
```

**Option B: Test Backend First**
```
http://localhost:3000/health
```
Should return: `{"status":"ok","timestamp":"..."}`

### 3. Register an Account

1. Go to: http://localhost:5173/register
2. Enter:
   - Email: `test@example.com`
   - Password: `password123`
3. Click "Register"
4. You'll be redirected to the Mansion!

### 4. Or Login (if you already registered)

1. Go to: http://localhost:5173/login
2. Enter your credentials
3. Click "Login"

## Troubleshooting

### Blank Page?
- Open browser console (F12)
- Check for errors
- Try refreshing (Ctrl+F5)

### Can't Connect?
- Verify servers are running
- Check ports 3000 and 5173 are not blocked
- Try different browser

### Login Not Working?
- Make sure backend is running
- Check console for API errors
- Try registering a new account

### Still Can't Access?
Run this command to check:
```powershell
# Check if servers are running
netstat -ano | findstr ":3000 :5173"
```

Should show both ports LISTENING.

## Direct Links

- **Home**: http://localhost:5173
- **Register**: http://localhost:5173/register
- **Login**: http://localhost:5173/login
- **Backend Health**: http://localhost:3000/health

## Test Credentials

You can register with any credentials:
- Email: anything@example.com
- Password: anything (min 6 chars)

No email verification needed!

## Browser Console Commands

Open console (F12) and try:
```javascript
// Check if React is loaded
console.log('React loaded:', !!window.React);

// Check current URL
console.log('Current URL:', window.location.href);

// Test backend connection
fetch('http://localhost:3000/health')
  .then(r => r.json())
  .then(d => console.log('Backend:', d))
  .catch(e => console.error('Backend error:', e));
```

## Common Issues

### Issue: "Cannot GET /"
**Solution**: Frontend not running. Start with `npm run dev`

### Issue: "Network Error"
**Solution**: Backend not running. Start with `cd server && npm run dev`

### Issue: "CORS Error"
**Solution**: Backend and frontend must both be running

### Issue: Blank screen
**Solution**: 
1. Clear browser cache
2. Hard refresh (Ctrl+Shift+R)
3. Try incognito mode

---

**Need more help? The servers are running, just open http://localhost:5173 in your browser!** 🎃
