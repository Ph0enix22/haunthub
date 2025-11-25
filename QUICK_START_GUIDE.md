# 🎃 HauntHub Quick Start Guide

## ✅ Everything is Fixed and Ready!

All errors have been cleared. The server is ready to run.

## 🚀 Start the Application

### Option 1: Automatic (Recommended)
```bash
restart-all.bat
```
This will:
- Kill any running servers
- Install dependencies
- Start backend (port 3000)
- Start frontend (port 5173)

### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
START_SERVER.bat
```

**Terminal 2 - Frontend:**
```bash
START_FRONTEND.bat
```

### Option 3: Individual Commands

**Backend:**
```bash
cd server
npm install
npm run dev
```

**Frontend:**
```bash
npm install
npm run dev
```

## 🔍 Health Check

Run this to diagnose any issues:
```bash
check-health.bat
```

## 🌐 Access the Application

Once both servers are running:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Health Check**: http://localhost:3000/health

## 📋 What's Working

✅ **Backend Server**
- Express server with ES modules
- 14-layer firewall protection
- All 11 room APIs
- Authentication system
- File-based database
- AI chatbot endpoint (optional)

✅ **Frontend**
- React + TypeScript
- 3D Haunted Mansion
- All 11 security challenge rooms
- AI-powered help chatbot
- Professional horror system
- Complete game mechanics

✅ **Features**
- Phishing detection
- Password analysis
- Network security
- Malware analysis
- Cryptography challenges
- Web security quests
- API security dungeon
- Terminal simulator
- Social engineering
- Red vs Blue team
- Wireless security

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Kill processes on ports
taskkill /F /IM node.exe
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
npm cache clean --force
npm install
```

### Server Won't Start
1. Check Node.js is installed: `node --version`
2. Check npm is installed: `npm --version`
3. Run health check: `check-health.bat`
4. Check logs for specific errors

### Frontend Won't Load
1. Ensure backend is running first
2. Check browser console for errors
3. Clear browser cache
4. Try incognito/private mode

## 🎮 First Time Setup

1. **Install Dependencies**
   ```bash
   npm install
   cd server
   npm install
   cd ..
   ```

2. **Create .env File** (optional)
   ```bash
   copy .env.example .env
   ```

3. **Start Servers**
   ```bash
   restart-all.bat
   ```

4. **Open Browser**
   - Go to http://localhost:5173
   - Register a new account
   - Start playing!

## 🔐 Optional: AI Chatbot

To enable AI-powered chat:

1. Get OpenAI API key from https://platform.openai.com/api-keys
2. Add to `.env`:
   ```
   OPENAI_API_KEY=sk-your-key-here
   ```
3. Install OpenAI package:
   ```bash
   cd server
   npm install openai
   ```
4. Restart server

Without API key, chatbot uses rule-based responses (still helpful!).

## 📊 Server Status

Check if everything is running:
- Backend: http://localhost:3000/health
- Should return: `{"status":"ok","timestamp":"..."}`

## 🎯 Default Credentials

For testing, you can register any account:
- Email: anything@example.com
- Password: anything (min 6 characters)

## 🛡️ Security Features

- ✅ Helmet.js security headers
- ✅ CORS protection
- ✅ Rate limiting
- ✅ SQL injection protection
- ✅ XSS protection
- ✅ Path traversal protection
- ✅ Command injection protection
- ✅ Brute force protection
- ✅ Auto-ban system
- ✅ Request size limiting
- ✅ CSRF protection
- ✅ Suspicious user-agent blocking
- ✅ Threat intelligence logging
- ✅ IP blacklist system

## 📝 Notes

- Backend runs on port 3000
- Frontend runs on port 5173
- Data stored in `server/data/` (auto-created)
- No database setup needed (file-based)
- All features work offline (except AI chat)

## 🎃 Ready to Play!

Everything is configured and ready. Just run:
```bash
restart-all.bat
```

Then open http://localhost:5173 and start your cybersecurity adventure!

---

**Need help? Check the floating ghost chatbot in any room! 👻**
