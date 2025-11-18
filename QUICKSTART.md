# 🎃 HauntHub - Quick Start

## Installation (One Command)

### Windows
```bash
install.bat
```

### Mac/Linux
```bash
npm run install:all
```

## Running the App

### Option 1: Automated (Windows)
```bash
start-dev.bat
```

### Option 2: Manual
**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## First Time Setup

1. **Open** http://localhost:5173
2. **Click** "Sign In" → "Don't have an account? Register here"
3. **Create** your account:
   - Name: Ghost Hunter
   - Email: test@haunthub.com
   - Password: Test1234
4. **Enter the Mansion** and start training!

## Available Rooms

✅ **Phishing Crypt** - Detect phishing emails  
✅ **Network Chamber** - Analyze network traffic  
🔜 **Password Vault** - Coming soon  
🔜 **Malware Laboratory** - Coming soon  

## Tech Stack

- **Frontend**: React + TypeScript + Three.js + Tailwind
- **Backend**: Node.js + Express + JWT Auth
- **Security**: Helmet, bcrypt, rate limiting, input validation

## Troubleshooting

**Port already in use?**
- Change PORT in `server/.env`
- Update VITE_API_URL in `.env`

**Can't connect to API?**
- Make sure backend is running on port 3000
- Check `server/.env` has correct settings

**Module not found?**
- Run `npm install` in root directory
- Run `npm install` in server directory

## What's Next?

- Complete challenges to earn points
- Climb the leaderboard
- Master cybersecurity skills
- Have fun! 👻

---

**Need help?** Check SETUP.md for detailed instructions.
