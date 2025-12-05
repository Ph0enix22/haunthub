# 🚀 HauntHub Deployment Guide

## Overview

HauntHub uses Docker Compose for containerized deployment with:
- **Frontend:** React + Nginx (Port 80)
- **API Server:** Node.js/Express (Port 3001)
- **AI Service:** Python/FastAPI (Port 8000)
- **Database:** PostgreSQL 15 (Port 5432)
- **Cache:** Redis 7 (Port 6379)

---

## Prerequisites

### Required
- Docker 20.10+ ([Install Docker](https://docs.docker.com/get-docker/))
- Docker Compose 2.0+ (included with Docker Desktop)
- 4GB RAM minimum (8GB recommended)
- 10GB disk space

### For Production
- Domain name (optional)
- SSL certificate (Let's Encrypt recommended)
- OpenAI or Anthropic API key

---

## Quick Start (Local Development)

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/haunthub.git
cd haunthub
```

### 2. Configure Environment
```bash
# Copy example environment file
cp .env.production.example .env.production

# Edit with your values
nano .env.production  # or use your favorite editor
```

**Required Variables:**
```env
JWT_SECRET=your-super-secret-jwt-key
POSTGRES_PASSWORD=your-super-secret-db-password
OPENAI_API_KEY=sk-your-openai-api-key
```

### 3. Deploy
```bash
# Windows
deploy.bat

# Linux/Mac
chmod +x deploy.sh
./deploy.sh
```

### 4. Access Application
- **Frontend:** http://localhost
- **API:** http://localhost:3001
- **AI Docs:** http://localhost:8000/docs

---

## Production Deployment

### Option 1: Docker Compose (Recommended for Small Scale)

#### 1. Server Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo apt install docker-compose-plugin

# Verify installation
docker --version
docker compose version
```

#### 2. Configure Environment
```bash
# Create production environment file
cp .env.production.example .env.production

# Generate secure secrets
openssl rand -base64 32  # For JWT_SECRET
openssl rand -base64 32  # For POSTGRES_PASSWORD

# Edit environment file
nano .env.production
```

**Production Environment:**
```env
# Security
JWT_SECRET=<generated-secret>
POSTGRES_PASSWORD=<generated-password>

# AI Provider
AI_PROVIDER=openai
OPENAI_API_KEY=sk-your-production-key

# URLs (update with your domain)
CLIENT_URL=https://haunthub.com
VITE_API_URL=https://api.haunthub.com
AI_SERVICE_URL=http://ai-service:8000

# Database
DATABASE_URL=postgresql://haunthub:${POSTGRES_PASSWORD}@postgres:5432/haunthub

# Monitoring
LOG_LEVEL=info
ENABLE_METRICS=true
```

#### 3. Deploy
```bash
# Build and start
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

#### 4. Setup SSL (Let's Encrypt)

**Install Certbot:**
```bash
sudo apt install certbot python3-certbot-nginx
```

**Get Certificate:**
```bash
sudo certbot --nginx -d haunthub.com -d www.haunthub.com
```

**Update nginx.conf:**
```nginx
server {
    listen 443 ssl http2;
    server_name haunthub.com;
    
    ssl_certificate /etc/letsencrypt/live/haunthub.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/haunthub.com/privkey.pem;
    
    # ... rest of config
}
```

---

### Option 2: Kubernetes (Recommended for Scale)

#### 1. Create Kubernetes Manifests

**deployment.yaml:**
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: haunthub-frontend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: haunthub-frontend
  template:
    metadata:
      labels:
        app: haunthub-frontend
    spec:
      containers:
      - name: frontend
        image: haunthub/frontend:latest
        ports:
        - containerPort: 80
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: haunthub-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: haunthub-api
  template:
    metadata:
      labels:
        app: haunthub-api
    spec:
      containers:
      - name: api
        image: haunthub/api:latest
        ports:
        - containerPort: 3001
        env:
        - name: JWT_SECRET
          valueFrom:
            secretKeyRef:
              name: haunthub-secrets
              key: jwt-secret
        resources:
          requests:
            memory: "512Mi"
            cpu: "500m"
          limits:
            memory: "1Gi"
            cpu: "1000m"
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: haunthub-ai
spec:
  replicas: 2
  selector:
    matchLabels:
      app: haunthub-ai
  template:
    metadata:
      labels:
        app: haunthub-ai
    spec:
      containers:
      - name: ai-service
        image: haunthub/ai-service:latest
        ports:
        - containerPort: 8000
        env:
        - name: OPENAI_API_KEY
          valueFrom:
            secretKeyRef:
              name: haunthub-secrets
              key: openai-api-key
        resources:
          requests:
            memory: "1Gi"
            cpu: "1000m"
          limits:
            memory: "2Gi"
            cpu: "2000m"
```

#### 2. Deploy to Kubernetes
```bash
# Create secrets
kubectl create secret generic haunthub-secrets \
  --from-literal=jwt-secret=<your-secret> \
  --from-literal=postgres-password=<your-password> \
  --from-literal=openai-api-key=<your-key>

# Apply manifests
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
kubectl apply -f ingress.yaml

# Check status
kubectl get pods
kubectl get services
```

---

### Option 3: Cloud Platforms

#### AWS (Elastic Beanstalk)

**1. Install EB CLI:**
```bash
pip install awsebcli
```

**2. Initialize:**
```bash
eb init -p docker haunthub
```

**3. Deploy:**
```bash
eb create haunthub-prod
eb deploy
```

#### Google Cloud (Cloud Run)

**1. Build and Push:**
```bash
gcloud builds submit --tag gcr.io/PROJECT_ID/haunthub-frontend
gcloud builds submit --tag gcr.io/PROJECT_ID/haunthub-api ./server
gcloud builds submit --tag gcr.io/PROJECT_ID/haunthub-ai ./ai-service
```

**2. Deploy:**
```bash
gcloud run deploy haunthub-frontend --image gcr.io/PROJECT_ID/haunthub-frontend
gcloud run deploy haunthub-api --image gcr.io/PROJECT_ID/haunthub-api
gcloud run deploy haunthub-ai --image gcr.io/PROJECT_ID/haunthub-ai
```

#### Heroku

**1. Create Apps:**
```bash
heroku create haunthub-frontend
heroku create haunthub-api
heroku create haunthub-ai
```

**2. Set Environment:**
```bash
heroku config:set JWT_SECRET=<secret> -a haunthub-api
heroku config:set OPENAI_API_KEY=<key> -a haunthub-ai
```

**3. Deploy:**
```bash
git push heroku main
```

---

## Database Management

### Backup Database
```bash
# Create backup
docker-compose exec postgres pg_dump -U haunthub haunthub > backup.sql

# Restore backup
docker-compose exec -T postgres psql -U haunthub haunthub < backup.sql
```

### Migrations
```bash
# Run migrations (when using Prisma)
docker-compose exec api npx prisma migrate deploy

# Generate Prisma client
docker-compose exec api npx prisma generate
```

### Access Database
```bash
# Connect to PostgreSQL
docker-compose exec postgres psql -U haunthub

# View tables
\dt

# Query users
SELECT * FROM users LIMIT 10;
```

---

## Monitoring & Logs

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f api
docker-compose logs -f ai-service

# Last 100 lines
docker-compose logs --tail=100 api
```

### Health Checks
```bash
# Frontend
curl http://localhost/health

# API
curl http://localhost:3001/health

# AI Service
curl http://localhost:8000/health

# Database
docker-compose exec postgres pg_isready -U haunthub

# Redis
docker-compose exec redis redis-cli ping
```

### Resource Usage
```bash
# Container stats
docker stats

# Disk usage
docker system df

# Clean up
docker system prune -a
```

---

## Scaling

### Horizontal Scaling
```bash
# Scale API servers
docker-compose up -d --scale api=3

# Scale AI service
docker-compose up -d --scale ai-service=2
```

### Load Balancing

**nginx.conf (for multiple API instances):**
```nginx
upstream api_backend {
    least_conn;
    server api-1:3001;
    server api-2:3001;
    server api-3:3001;
}

location /api {
    proxy_pass http://api_backend;
}
```

---

## Security Checklist

### Before Production

- [ ] Change all default passwords
- [ ] Generate strong JWT secret (32+ characters)
- [ ] Enable HTTPS/SSL
- [ ] Configure firewall rules
- [ ] Set up rate limiting
- [ ] Enable CORS only for your domain
- [ ] Disable debug mode
- [ ] Set secure cookie flags
- [ ] Implement CSP headers
- [ ] Regular security updates
- [ ] Backup strategy in place
- [ ] Monitoring and alerts configured

### Environment Variables
```env
# Never commit these to git
JWT_SECRET=<strong-random-string>
POSTGRES_PASSWORD=<strong-random-string>
OPENAI_API_KEY=<your-api-key>
```

---

## Troubleshooting

### Services Won't Start

**Check logs:**
```bash
docker-compose logs
```

**Common issues:**
- Port already in use: Change ports in docker-compose.yml
- Out of memory: Increase Docker memory limit
- Missing environment variables: Check .env.production

### Database Connection Failed

**Check PostgreSQL:**
```bash
docker-compose exec postgres pg_isready -U haunthub
```

**Reset database:**
```bash
docker-compose down -v
docker-compose up -d
```

### AI Service Errors

**Check API key:**
```bash
docker-compose exec ai-service env | grep API_KEY
```

**Test AI service:**
```bash
curl -X POST http://localhost:8000/generate-phishing \
  -H "Content-Type: application/json" \
  -d '{"difficulty": "easy", "context": "corporate"}'
```

### High Memory Usage

**Check stats:**
```bash
docker stats
```

**Limit resources in docker-compose.yml:**
```yaml
services:
  api:
    deploy:
      resources:
        limits:
          memory: 1G
          cpus: '1.0'
```

---

## Performance Optimization

### Enable Caching
```javascript
// server/index.js
import redis from 'redis';
const cache = redis.createClient({ url: process.env.REDIS_URL });

// Cache challenge responses
app.get('/api/challenges/:id', async (req, res) => {
  const cached = await cache.get(`challenge:${req.params.id}`);
  if (cached) return res.json(JSON.parse(cached));
  
  // ... fetch from database
  await cache.setEx(`challenge:${req.params.id}`, 3600, JSON.stringify(data));
});
```

### Database Indexing
```sql
-- Add indexes for common queries
CREATE INDEX idx_user_challenge_progress_user_completed 
ON user_challenge_progress(user_id, completed, completed_at DESC);

CREATE INDEX idx_challenges_room_difficulty 
ON challenges(room_id, difficulty);
```

### CDN for Static Assets
- Use CloudFlare, AWS CloudFront, or similar
- Configure in nginx.conf
- Set long cache headers

---

## Backup Strategy

### Automated Backups

**backup.sh:**
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
docker-compose exec -T postgres pg_dump -U haunthub haunthub > backup_$DATE.sql
aws s3 cp backup_$DATE.sql s3://haunthub-backups/
```

**Cron job:**
```bash
# Daily backup at 2 AM
0 2 * * * /path/to/backup.sh
```

---

## Rollback Procedure

### Quick Rollback
```bash
# Stop current version
docker-compose down

# Checkout previous version
git checkout <previous-commit>

# Rebuild and deploy
docker-compose build
docker-compose up -d
```

### Database Rollback
```bash
# Restore from backup
docker-compose exec -T postgres psql -U haunthub haunthub < backup_previous.sql
```

---

## Support & Resources

- **Documentation:** See all `*.md` files in root
- **Issues:** GitHub Issues
- **Logs:** `docker-compose logs -f`
- **Health:** http://localhost:3001/health

---

**Deployment complete. Your haunted mansion is now live! 🎃🚀**
