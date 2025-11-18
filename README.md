# 👻 HauntHub

**Where Hackers Get Haunted** - An interactive cybersecurity training platform with a Halloween-themed haunted mansion interface.

## 🎃 Features

- **Phishing Crypt**: Learn to identify phishing emails through interactive challenges
- **Network Chamber**: Detect network anomalies and suspicious traffic patterns
- **Password Vault**: Test password strength and security practices (Coming Soon)
- **Malware Laboratory**: Analyze malicious files and threats (Coming Soon)
- **3D Haunted Mansion**: Immersive Three.js interface with ghostly animations
- **Gamification**: Earn points, level up, and compete on the leaderboard

## 🛠️ Tech Stack

### Frontend
- React 18 with TypeScript
- Three.js & React Three Fiber for 3D graphics
- Tailwind CSS for styling
- Framer Motion for animations
- Vite for build tooling

### Backend
- Node.js with Express
- JWT authentication with bcrypt
- Helmet.js for security headers
- Rate limiting and CORS protection
- Zod for input validation

### Security Features
- OWASP best practices
- Input sanitization
- SQL injection prevention
- XSS protection
- Secure password hashing

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd haunthub
```

2. Install frontend dependencies
```bash
npm install
```

3. Install backend dependencies
```bash
cd server
npm install
```

4. Set up environment variables

Frontend (.env):
```bash
cp .env.example .env
```

Backend (server/.env):
```bash
cd server
cp .env.example .env
# Edit .env and add your JWT_SECRET
```

### Running the Application

**IMPORTANT: You need TWO terminals running at the same time!**

#### Option 1: Automated (Windows)
```bash
start-dev.bat
```
Wait 10 seconds, then open http://localhost:5173

#### Option 2: Manual

**Terminal 1 - Backend (MUST START FIRST):**
```bash
cd server
npm run dev
```
Wait for: `🎃 HauntHub server running on port 3000`

**Terminal 2 - Frontend:**
```bash
npm run dev
```
Wait for: `Local: http://localhost:5173/`

**Then open:** http://localhost:5173

#### Verify Servers Are Running
```bash
check-servers.bat
```

**Common Issue:** Getting 404 errors? See **START_HERE.md** or **FIX_404_ERROR.md**

## 🎮 How to Play

1. **Register** an account or **Login**
2. **Enter the Mansion** from the home page
3. **Select a Room** to begin training
4. **Complete Challenges** to earn points
5. **Level Up** and climb the leaderboard

## 🏗️ Project Structure

```
haunthub/
├── src/
│   ├── components/      # React components
│   ├── pages/          # Page components
│   ├── contexts/       # React contexts (Auth)
│   ├── services/       # API services
│   ├── types/          # TypeScript types
│   └── utils/          # Utility functions
├── server/
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   ├── middleware/     # Auth & validation
│   └── db/            # Database (mock for now)
└── public/            # Static assets
```

## 🔒 Security

This project follows OWASP security best practices:
- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- Rate limiting
- Secure HTTP headers
- CORS protection

## 🎨 Design System

### Colors
- **Primary Purple**: `#8B5CF6` - Mysterious and magical
- **Accent Orange**: `#F97316` - Halloween energy
- **Glow Green**: `#10B981` - Ghost effects
- **Dark Background**: `#1F2937`

### Animations
- Smooth ghost floating effects
- Cubic-bezier easing for natural motion
- Fog transitions between pages

## 📝 Future Enhancements

- [ ] PostgreSQL database integration
- [ ] AI-powered phishing email generation (OpenAI/Anthropic)
- [ ] TensorFlow.js client-side anomaly detection
- [ ] Password strength analyzer room
- [ ] Malware analysis sandbox
- [ ] Real-time multiplayer challenges
- [ ] Achievement system
- [ ] Social features and team competitions

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎃 Happy Haunting!

Built with 💜 for cybersecurity education
