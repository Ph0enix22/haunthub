---
inclusion: always
---

# HauntHub Tech Stack

## Frontend
- React with TypeScript
- Three.js for 3D haunted mansion interface
- Tailwind CSS for spooky styling
- Framer Motion for smooth ghostly animations

## Backend
- Node.js/Express (core API)
- Python FastAPI for AI/NLP models
- PostgreSQL for user progress and leaderboard

## AI/ML
- OpenAI/Anthropic API for NLP phishing email generation
- TensorFlow.js for client-side anomaly detection
- Scikit-learn for threat classification

## Security
- JWT authentication
- OWASP security best practices
- Helmet.js for security headers

## Security Implementation Standards

### Authentication
- Use bcrypt for password hashing
- JWT tokens expire in 1 hour
- Refresh tokens stored in httpOnly cookies

### Input Validation
- Sanitize all user inputs
- Use Zod schema validation
- Never trust client-side data

### API Security
- Rate limiting on all endpoints
- Proper CORS configuration
- Secure headers via Helmet.js

### Vulnerability Checks
- Scan for hardcoded secrets
- Check dependencies for known vulnerabilities
- All endpoints protected against SQL injection, XSS

## Halloween Design System

### Colors
- Primary: #8B5CF6 (Deep Purple, mysterious)
- Accent: #F97316 (Electric Orange, Halloween energy)
- Glow: #10B981 (Neon Green, ghost effects)
- Dark: #1F2937 (Dark background)

### Animations
- Subtle ghost effects on all interactions
- Easing: cubic-bezier(0.4, 0, 0.2, 1)
- Page transitions fade in/out with fog effect

### Icons
- Ghosts, skulls, bats, spiders (lucide-react)
- Glow effects on hover
