# ⚡ HauntHub Quick Reference Card

## 🚀 START THE APP

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend  
npm run dev

# Browser
http://localhost:5173
```

## 🔐 TEST CREDENTIALS

```
Email: test@haunthub.com
Password: password123
```

## 📁 KEY FILES

| File | Purpose |
|------|---------|
| `server/routes/auth.js` | Authentication logic |
| `src/contexts/AuthContext.tsx` | Auth state management |
| `src/pages/Login.tsx` | Login page |
| `src/pages/Register.tsx` | Registration page |
| `server/middleware/validation.js` | Input validation |

## 🐛 QUICK DEBUG

```bash
# Check backend is running
curl http://localhost:3000/health

# Check frontend is running
curl http://localhost:5173

# View logs
# Browser: F12 → Console
# Server: Check terminal
```

## 📊 PROJECT STATS

- **Files:** 56+
- **Lines:** 2000+
- **Components:** 6
- **Pages:** 6
- **Routes:** 4

## 🎯 NEXT TO BUILD

1. **Password Vault** (2h) - See BUILD_PASSWORD_VAULT.md
2. **PostgreSQL** (4h) - Database migration
3. **Malware Lab** (4h) - Fourth game room
4. **User Profile** (3h) - Stats dashboard

## 🔧 COMMON COMMANDS

```bash
# Install all dependencies
npm run install:all

# Start development
npm run dev              # Frontend
npm run dev:server       # Backend

# Build for production
npm run build

# Run tests
npm run test

# Check types
npm run type-check

# Lint code
npm run lint
```

## 📚 DOCUMENTATION

| Doc | When to Use |
|-----|-------------|
| **INDEX.md** | Find any documentation |
| **QUICKSTART.md** | First time setup |
| **TESTING_GUIDE.md** | Test registration/login |
| **TROUBLESHOOTING.md** | Something's broken |
| **BUILD_PASSWORD_VAULT.md** | Build next feature |
| **CURRENT_STATUS.md** | See what's done |

## 🎮 GAME ROOMS

| Room | Status | Points |
|------|--------|--------|
| Phishing Crypt | ✅ Complete | 10 |
| Network Chamber | ✅ Complete | 15 |
| Password Vault | 📋 Ready to build | 12 |
| Malware Lab | 📋 Planned | 15 |

## 🔒 SECURITY FEATURES

- ✅ JWT Authentication
- ✅ bcrypt Password Hashing
- ✅ Input Validation (Zod)
- ✅ Rate Limiting
- ✅ CORS Protection
- ✅ Helmet Security Headers
- ✅ XSS Prevention

## 🌐 API ENDPOINTS

```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
GET  /api/phishing/challenge
POST /api/phishing/submit
GET  /api/network/anomaly
POST /api/network/analyze
GET  /api/leaderboard
GET  /health
```

## 💡 QUICK TIPS

- Use simple passwords for testing: `password123`
- Check both browser AND server consoles
- Server restart clears all users (mock DB)
- JWT tokens expire after 1 hour
- Rate limit: 100 requests per 15 minutes

## 🆘 EMERGENCY FIXES

```bash
# Nothing works?
1. Restart both servers
2. Clear browser cache
3. Check .env files
4. npm install in both directories

# Can't register?
1. Use simple password (8+ chars)
2. Check server is running
3. Check browser console
4. Try different email

# Can't login?
1. Make sure you registered first
2. Check password is correct
3. Server restart clears users
4. Check server console
```

## 📞 HELP RESOURCES

1. **TROUBLESHOOTING.md** - Common issues
2. **TESTING_GUIDE.md** - How to test
3. **Browser Console** - Frontend errors
4. **Server Console** - Backend errors
5. **Network Tab** - API requests

## 🎃 QUICK WINS

Want to see it work fast?
1. Start both servers (2 min)
2. Register account (30 sec)
3. Play Phishing Crypt (2 min)
4. Check leaderboard (10 sec)
5. **Total: 5 minutes to working app!**

---

**Keep this handy!** 👻
