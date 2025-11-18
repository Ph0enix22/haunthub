# 🎃 HauntHub Setup Guide

## Quick Start

### 1. Install Dependencies

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd server
npm install
cd ..
```

### 2. Environment Setup

The `.env` files are already created. For production, update the JWT_SECRET in `server/.env`:

```bash
# server/.env
JWT_SECRET=your-super-secret-production-key-here
```

### 3. Start the Application

**Option A: Run both servers manually**

Terminal 1 (Backend):
```bash
cd server
npm run dev
```

Terminal 2 (Frontend):
```bash
npm run dev
```

**Option B: Use the provided scripts (if you create them)**

You can add these to your root `package.json`:
```json
"scripts": {
  "dev:server": "cd server && npm run dev",
  "dev:client": "npm run dev",
  "install:all": "npm install && cd server && npm install"
}
```

### 4. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- Health Check: http://localhost:3000/health

## 🎮 Testing the App

1. **Register a new account** at http://localhost:5173/register
2. **Login** with your credentials
3. **Enter the Mansion** and explore the 3D interface
4. **Select a Room**:
   - Phishing Crypt - Detect phishing emails
   - Network Chamber - Analyze network traffic
5. **Complete challenges** to earn points
6. **Check the Leaderboard** to see your ranking

## 🔧 Development

### Frontend Development
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # Check TypeScript types
```

### Backend Development
```bash
cd server
npm run dev          # Start with nodemon (auto-reload)
npm start            # Start production server
```

## 📦 Project Structure

```
haunthub/
├── src/                    # Frontend source
│   ├── components/         # React components
│   ├── pages/             # Page components
│   ├── contexts/          # React contexts
│   ├── services/          # API services
│   ├── types/             # TypeScript types
│   └── utils/             # Utilities
├── server/                # Backend source
│   ├── routes/            # Express routes
│   ├── services/          # Business logic
│   ├── middleware/        # Auth & validation
│   └── db/               # Database (mock)
└── public/               # Static assets
```

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 or 5173 is already in use:
- Change `PORT` in `server/.env`
- Update `VITE_API_URL` in `.env` to match

### CORS Errors
Make sure `CLIENT_URL` in `server/.env` matches your frontend URL.

### Module Not Found
Run `npm install` in both root and server directories.

## 🚀 Next Steps

1. **Add PostgreSQL**: Replace mock database with real PostgreSQL
2. **AI Integration**: Connect OpenAI/Anthropic for dynamic phishing emails
3. **More Rooms**: Implement Password Vault and Malware Lab
4. **Achievements**: Add badge system
5. **Multiplayer**: Real-time challenges with other players

## 📝 Notes

- The current implementation uses in-memory storage (mock database)
- For production, implement proper database and session management
- Update JWT_SECRET before deploying
- Consider adding Redis for session storage
- Implement proper logging and monitoring

Happy Haunting! 👻
