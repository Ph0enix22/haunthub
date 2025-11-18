# 🔧 HauntHub Troubleshooting Guide

## Common Issues & Solutions

### 🚫 Installation Issues

#### Problem: `npm install` fails
**Solutions:**
1. Check Node.js version (need 18+)
   ```bash
   node --version
   ```
2. Clear npm cache
   ```bash
   npm cache clean --force
   ```
3. Delete node_modules and try again
   ```bash
   rmdir /s /q node_modules
   npm install
   ```

#### Problem: Server dependencies won't install
**Solutions:**
1. Make sure you're in the server directory
   ```bash
   cd server
   npm install
   ```
2. Check for permission issues (run as admin if needed)

---

### 🌐 Connection Issues

#### Problem: "Cannot connect to API"
**Symptoms:**
- Login fails with network error
- Challenges won't load
- Leaderboard shows empty

**Solutions:**
1. Check if backend is running
   ```bash
   # Should see: "🎃 HauntHub server running on port 3000"
   ```
2. Verify backend URL in `.env`
   ```
   VITE_API_URL=http://localhost:3000/api
   ```
3. Check if port 3000 is available
   ```bash
   netstat -ano | findstr :3000
   ```
4. Try accessing health endpoint
   ```
   http://localhost:3000/health
   ```

#### Problem: CORS errors in browser console
**Solutions:**
1. Check `CLIENT_URL` in `server/.env`
   ```
   CLIENT_URL=http://localhost:5173
   ```
2. Make sure both servers are running
3. Clear browser cache and reload

---

### 🔐 Authentication Issues

#### Problem: "Invalid credentials" on login
**Solutions:**
1. Make sure you registered first
2. Check email format is correct
3. Password is case-sensitive
4. Try registering a new account

#### Problem: Redirected to login after registering
**Solutions:**
1. Check browser console for errors
2. Verify JWT_SECRET is set in `server/.env`
3. Check if token is being stored
   - Open DevTools → Application → Local Storage
   - Look for `authToken`

#### Problem: "Token expired" error
**Solutions:**
1. Tokens expire after 1 hour (by design)
2. Simply login again
3. To change expiry, edit `server/middleware/auth.js`:
   ```javascript
   expiresIn: '24h'  // Change from '1h'
   ```

---

### 🎮 Game Issues

#### Problem: Challenges won't load
**Symptoms:**
- Spinning loading icon forever
- Blank screen in game rooms

**Solutions:**
1. Check browser console for errors
2. Verify you're logged in
3. Check backend is running
4. Try refreshing the page
5. Clear browser cache

#### Problem: Score not updating
**Solutions:**
1. Check if backend is running
2. Verify API endpoints are working
3. Check browser console for errors
4. Note: Scores reset when server restarts (mock database)

#### Problem: Leaderboard is empty
**Solutions:**
1. This is normal if no users have played yet
2. Complete some challenges to add scores
3. Note: Leaderboard resets when server restarts

---

### 🖥️ Display Issues

#### Problem: 3D mansion not showing
**Solutions:**
1. Check if WebGL is supported
   - Visit: https://get.webgl.org/
2. Update graphics drivers
3. Try a different browser (Chrome recommended)
4. Check browser console for Three.js errors

#### Problem: Animations are laggy
**Solutions:**
1. Close other browser tabs
2. Disable browser extensions
3. Check CPU/GPU usage
4. Try reducing graphics quality:
   - Edit `src/pages/Mansion.tsx`
   - Reduce `maxDistance` in OrbitControls

#### Problem: Text is too small/large
**Solutions:**
1. Check browser zoom level (should be 100%)
2. Adjust browser font size settings
3. The app is responsive - try different window sizes

---

### 🔧 Development Issues

#### Problem: Hot reload not working
**Solutions:**
1. Restart Vite dev server
2. Check if files are being watched
3. Try deleting `.vite` folder
4. Restart your editor

#### Problem: TypeScript errors
**Solutions:**
1. Run type check
   ```bash
   npm run type-check
   ```
2. Restart TypeScript server in VS Code
   - Ctrl+Shift+P → "TypeScript: Restart TS Server"
3. Check `tsconfig.json` is correct

#### Problem: Tailwind classes not working
**Solutions:**
1. Check `tailwind.config.js` includes your files
2. Restart dev server
3. Verify PostCSS is configured
4. Check `index.css` imports Tailwind

---

### 🗄️ Database Issues

#### Problem: Users disappear after restart
**Explanation:**
- This is expected behavior
- Currently using in-memory mock database
- Data resets when server restarts

**Solutions:**
1. For development: Just re-register
2. For production: Implement PostgreSQL
   - See README.md for database setup

#### Problem: Leaderboard resets
**Explanation:**
- Same as above - mock database

**Solutions:**
1. Accept it for development
2. Implement persistent database for production

---

### 🚀 Performance Issues

#### Problem: Slow page loads
**Solutions:**
1. Check internet connection
2. Clear browser cache
3. Check if running in development mode
4. Build for production:
   ```bash
   npm run build
   npm run preview
   ```

#### Problem: High memory usage
**Solutions:**
1. Close unused browser tabs
2. Restart browser
3. Check for memory leaks in DevTools
4. Reduce 3D complexity if needed

---

### 🐛 Error Messages

#### "Module not found"
**Solution:**
```bash
npm install
cd server && npm install
```

#### "Port already in use"
**Solution:**
1. Find process using port:
   ```bash
   netstat -ano | findstr :3000
   ```
2. Kill the process or change port in `.env`

#### "Cannot read property of undefined"
**Solution:**
1. Check browser console for full error
2. Verify API is returning expected data
3. Check if you're logged in
4. Try clearing local storage

#### "Network Error"
**Solution:**
1. Backend not running
2. Wrong API URL in `.env`
3. CORS issue - check `server/.env`

---

### 📱 Browser-Specific Issues

#### Chrome
- Usually works best
- Enable hardware acceleration for 3D

#### Firefox
- May need to enable WebGL
- Check about:config for webgl settings

#### Safari
- Some Three.js features may not work
- Try Chrome or Firefox instead

#### Edge
- Should work like Chrome
- Update to latest version

---

### 🔍 Debugging Tips

#### Check Backend Logs
Look at the terminal running the server for errors

#### Check Browser Console
Press F12 → Console tab for frontend errors

#### Check Network Tab
F12 → Network tab to see API requests/responses

#### Check Local Storage
F12 → Application → Local Storage → Check authToken

#### Test API Directly
Use browser or Postman to test endpoints:
```
GET http://localhost:3000/health
POST http://localhost:3000/api/auth/login
```

---

### 🆘 Still Having Issues?

1. **Check all documentation:**
   - README.md
   - SETUP.md
   - QUICKSTART.md

2. **Verify setup:**
   - Node.js 18+ installed
   - Both servers running
   - Environment files configured
   - Dependencies installed

3. **Try fresh install:**
   ```bash
   # Delete everything and start over
   rmdir /s /q node_modules
   rmdir /s /q server\node_modules
   npm run install:all
   ```

4. **Check system requirements:**
   - Node.js 18+
   - Modern browser with WebGL
   - 4GB+ RAM
   - Stable internet connection

---

### 📝 Reporting Issues

If you find a bug, please include:
- Error message (full text)
- Browser and version
- Node.js version
- Steps to reproduce
- Screenshots if applicable
- Console logs

---

## Quick Fixes Checklist

- [ ] Both servers running?
- [ ] Environment files configured?
- [ ] Dependencies installed?
- [ ] Correct Node.js version?
- [ ] Browser console checked?
- [ ] Backend logs checked?
- [ ] Tried refreshing page?
- [ ] Tried different browser?
- [ ] Cleared cache?
- [ ] Restarted servers?

---

**Most issues can be solved by:**
1. Restarting both servers
2. Clearing browser cache
3. Re-installing dependencies
4. Checking environment files

**Happy Haunting!** 👻
