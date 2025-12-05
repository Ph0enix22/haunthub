# 🎃 HauntHub

> **Where hackers face their doom.** An interactive cybersecurity training platform with a Halloween-themed haunted mansion interface.

[![Live Demo](https://img.shields.io/badge/demo-live-success?style=for-the-badge)](https://haunthub-production.up.railway.app)
[![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)](LICENSE)

![HauntHub Banner](https://img.shields.io/badge/HauntHub-Cybersecurity_Training-8B5CF6?style=for-the-badge&logo=ghost&logoColor=white)

---

## 🕸️ About

HauntHub gamifies cybersecurity education through an immersive 3D haunted mansion experience. Navigate through spooky rooms, each teaching different security concepts through interactive challenges with ghostly animations and Halloween-themed design.

### ✨ Features

- 🏚️ **Interactive 3D Mansion** - Navigate through 10 haunted rooms
- 🎣 **Phishing Detection** - Analyze suspicious emails and identify threats
- 👁️ **Anomaly Detection** - Spot network traffic anomalies
- 🔐 **Password Security** - Learn entropy and cracking techniques
- 🕸️ **Network Analysis** - Dive into packet captures
- 🎭 **Social Engineering** - Resist manipulation tactics
- 🔮 **Cryptography** - Decrypt ciphers and modern encryption
- 🧪 **Web Security** - Exploit and defend web vulnerabilities
- 📡 **Wireless Security** - Secure wireless communications
- ⚔️ **Red Team Arena** - Full penetration testing scenarios

---

## 🚀 Live Demo

**Frontend:** [https://haunthub-production.up.railway.app](https://haunthub-production.up.railway.app)

**Backend API:** [https://haunthub-production-ca67.up.railway.app](https://haunthub-production-ca67.up.railway.app)

---

## 🛠️ Tech Stack

### Frontend
- **React** + **TypeScript** - Modern UI framework
- **Three.js** - 3D haunted mansion interface
- **Tailwind CSS** - Spooky styling
- **Framer Motion** - Smooth ghostly animations
- **Zustand** - State management

### Backend
- **Node.js** + **Express** - Core API server
- **Python FastAPI** - AI/NLP for phishing email generation
- **JWT** - Secure authentication
- **Helmet.js** - Security headers

### AI/ML
- **OpenAI API** - NLP phishing email generation
- **TensorFlow.js** - Client-side anomaly detection

### Deployment
- **Railway** - Cloud hosting
- **Docker** - Containerization
- **Nginx** - Static file serving

---

## 📦 Installation

### Prerequisites
- Node.js 18+
- Python 3.9+
- OpenAI API Key

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/haunthub.git
cd haunthub
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Install backend dependencies**
```bash
cd server
npm install
cd ..
```

4. **Install AI service dependencies**
```bash
cd ai-service
pip install -r requirements.txt
cd ..
```

5. **Configure environment variables**

Create `.env` in the root:
```env
VITE_API_URL=http://localhost:3001/api
```

Create `server/.env`:
```env
NODE_ENV=development
PORT=3001
JWT_SECRET=your-secret-key-here
OPENAI_API_KEY=your-openai-api-key
CLIENT_URL=http://localhost:5173
```

Create `ai-service/.env`:
```env
OPENAI_API_KEY=your-openai-api-key
```

6. **Run the application**

Terminal 1 - Frontend:
```bash
npm run dev
```

Terminal 2 - Backend:
```bash
cd server
npm start
```

Terminal 3 - AI Service:
```bash
cd ai-service
python main.py
```

Visit `http://localhost:5173` 🎃

---

## 🚢 Deployment (Railway)

### Deploy Frontend

1. Create new Railway project from GitHub repo
2. Set **Root Directory** to `/` (root)
3. Add environment variable:
   ```
   VITE_API_URL=https://your-backend-url.railway.app/api
   ```
4. Generate domain on port **80**

### Deploy Backend

1. Create new service in same Railway project
2. Set **Root Directory** to `server`
3. Add environment variables:
   ```
   NODE_ENV=production
   PORT=8080
   JWT_SECRET=your-secret-key
   OPENAI_API_KEY=your-openai-key
   CLIENT_URL=https://your-frontend-url.railway.app
   ```
4. Generate domain on port **8080**

### Deploy AI Service (Optional)

1. Create new service in same Railway project
2. Set **Root Directory** to `ai-service`
3. Add environment variables:
   ```
   OPENAI_API_KEY=your-openai-key
   ```
4. Generate domain on port **8000**

---

## 🎮 How to Play

1. **Sign Up** - Create your ghost hunter account
2. **Enter the Mansion** - Navigate to the haunted entrance
3. **Choose Your Path** - Select from 10 spooky security rooms
4. **Complete Challenges** - Solve security puzzles and earn soul points
5. **Level Up** - Unlock advanced rooms as you progress
6. **Climb the Leaderboard** - Compete with other ghost hunters

---

## 🎨 Design System

### Colors
- **Primary:** `#8B5CF6` (Deep Purple, mysterious)
- **Accent:** `#F97316` (Electric Orange, Halloween energy)
- **Glow:** `#10B981` (Neon Green, ghost effects)
- **Dark:** `#1F2937` (Dark background)

### Animations
- Subtle ghost effects on all interactions
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)`
- Page transitions with fog effects

---

## 🔒 Security Features

- **JWT Authentication** - Secure token-based auth
- **bcrypt Password Hashing** - Industry-standard encryption
- **Rate Limiting** - Prevent brute force attacks
- **Helmet.js** - Security headers
- **Input Validation** - Zod schema validation
- **CORS Protection** - Proper origin configuration

---

## 📁 Project Structure

```
haunthub/
├── src/                    # Frontend React app
│   ├── components/         # React components
│   ├── pages/             # Page components
│   ├── services/          # API services
│   ├── store/             # Zustand state management
│   └── types/             # TypeScript types
├── server/                # Backend Node.js API
│   ├── routes/            # API routes
│   ├── middleware/        # Auth & validation
│   ├── db/                # File-based storage
│   └── services/          # Business logic
├── ai-service/            # Python AI service
│   ├── main.py            # FastAPI server
│   └── prompts.py         # AI prompt templates
├── public/                # Static assets
├── docs/                  # Documentation
└── scripts/               # Deployment scripts
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🎃 Acknowledgments

- Halloween-themed design inspired by classic horror aesthetics
- Security challenges based on OWASP Top 10
- Built with love for cybersecurity education

---

## 📞 Contact

**Project Link:** [https://github.com/yourusername/haunthub](https://github.com/yourusername/haunthub)

**Live Demo:** [https://haunthub-production.up.railway.app](https://haunthub-production.up.railway.app)

---

<div align="center">

**Made with 💀 by ghost hunters, for ghost hunters**

</div>
