# 🧠 HauntHub AI Service

The "Haunted Brain" - AI-powered challenge generation microservice.

## What Makes This Special

This isn't just an OpenAI wrapper. This service:

1. **Context-Aware Generation** - Prompts are crafted to generate Halloween-themed, realistic cybersecurity challenges
2. **Prompt Injection Protection** - Sanitizes all user inputs before sending to LLM
3. **Multi-Provider Support** - Works with OpenAI or Anthropic (Claude)
4. **Educational Focus** - Every generated challenge includes learning objectives

## Quick Start

### 1. Install Dependencies

```bash
cd ai-service
pip install -r requirements.txt
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env and add your API key
```

### 3. Run Service

```bash
python main.py
```

Service runs on `http://localhost:8000`

## API Endpoints

### Health Check
```bash
GET /health
```

### Generate Phishing Email
```bash
POST /generate-phishing
Content-Type: application/json

{
  "difficulty": "medium",
  "context": "corporate"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "from": "security@haunt3d-corp.com",
    "subject": "URGENT: Your Haunted Mansion Access Expires Tonight",
    "body": "...",
    "isPhishing": true,
    "indicators": ["suspicious domain", "urgency tactics"],
    "technique": "urgency manipulation"
  }
}
```

### Generate Network Anomaly
```bash
POST /generate-anomaly
Content-Type: application/json

{
  "difficulty": "hard",
  "traffic_type": "mixed"
}
```

### Generate Password Challenge
```bash
POST /generate-password
Content-Type: application/json

{
  "difficulty": "medium"
}
```

### Generate Social Engineering Scenario
```bash
POST /generate-social-eng
Content-Type: application/json

{
  "difficulty": "hard",
  "technique": "pretexting"
}
```

### Analyze Network Traffic
```bash
POST /analyze-network
Content-Type: application/json

{
  "traffic": [
    {
      "timestamp": 1234567890,
      "sourceIP": "192.168.1.100",
      "destIP": "10.0.0.50",
      "protocol": "TCP",
      "port": 443,
      "bytes": 1024
    }
  ]
}
```

## The "Wow" Factor

### Creative Prompts

The prompts in `prompts.py` are designed to generate:

- **Phishing Emails**: "A foreclosure notice on your Haunted Mansion" or "Cursed artifact delivery notification"
- **Network Anomalies**: "Ghost" patterns in traffic that require careful observation
- **Passwords**: Halloween-themed like "Gh0st!Hunt3r2023" with realistic entropy calculations
- **Social Engineering**: Scenarios with haunted mansion staff and supernatural events

### Security

- **Input Sanitization**: Prevents prompt injection attacks
- **Rate Limiting**: Prevents abuse (configure in .env)
- **Error Handling**: Graceful degradation if AI service fails

## Architecture

```
Frontend (React)
    ↓
Node.js API (Gateway)
    ↓
Python AI Service (This)
    ↓
OpenAI/Anthropic API
```

## Development

### Test Endpoints

```bash
# Health check
curl http://localhost:8000/health

# Generate phishing email
curl -X POST http://localhost:8000/generate-phishing \
  -H "Content-Type: application/json" \
  -d '{"difficulty": "medium", "context": "corporate"}'
```

### Add New Challenge Type

1. Add system prompt to `prompts.py`
2. Create prompt builder function
3. Add endpoint to `main.py`
4. Update frontend to call new endpoint

## Performance

- **Response Time**: < 3s (depends on AI provider)
- **Concurrent Requests**: Handles 100+ with async
- **Caching**: Consider adding Redis for repeated requests

## Deployment

### Docker

```dockerfile
FROM python:3.10-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "main.py"]
```

### Environment Variables

Required:
- `OPENAI_API_KEY` or `ANTHROPIC_API_KEY`

Optional:
- `AI_PROVIDER` (default: openai)
- `ALLOWED_ORIGINS` (CORS)
- `PORT` (default: 8000)

## Troubleshooting

### "OpenAI API key not configured"
- Check `.env` file exists
- Verify `OPENAI_API_KEY` is set
- Restart service after changing .env

### "Invalid JSON response from AI"
- AI provider returned non-JSON
- Check prompt formatting
- Try different model (GPT-4 vs GPT-3.5)

### Slow Response Times
- AI generation takes 2-5 seconds
- Consider caching common challenges
- Use faster models for easy difficulty

## Next Steps

1. Add Redis caching for generated challenges
2. Implement rate limiting per user
3. Add telemetry/monitoring
4. Create challenge validation endpoint
5. Add batch generation for pre-populating database

---

**This is the brain. Make it think creatively. 🧠👻**
