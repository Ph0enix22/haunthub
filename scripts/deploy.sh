#!/bin/bash

# HauntHub Deployment Script
# ==========================

set -e

echo "========================================="
echo "  HauntHub Deployment"
echo "========================================="
echo ""

# Check if .env.production exists
if [ ! -f .env.production ]; then
    echo "❌ Error: .env.production not found"
    echo "Please copy .env.production.example to .env.production and configure it"
    exit 1
fi

# Load environment variables
export $(cat .env.production | grep -v '^#' | xargs)

# Check required variables
if [ -z "$JWT_SECRET" ] || [ -z "$POSTGRES_PASSWORD" ]; then
    echo "❌ Error: JWT_SECRET and POSTGRES_PASSWORD must be set"
    exit 1
fi

if [ -z "$OPENAI_API_KEY" ] && [ -z "$ANTHROPIC_API_KEY" ]; then
    echo "❌ Error: Either OPENAI_API_KEY or ANTHROPIC_API_KEY must be set"
    exit 1
fi

echo "✅ Environment variables validated"
echo ""

# Build and start services
echo "🔨 Building Docker images..."
docker-compose build

echo ""
echo "🚀 Starting services..."
docker-compose up -d

echo ""
echo "⏳ Waiting for services to be healthy..."
sleep 10

# Check service health
echo ""
echo "🏥 Checking service health..."

# Check frontend
if curl -f http://localhost/health > /dev/null 2>&1; then
    echo "✅ Frontend: healthy"
else
    echo "❌ Frontend: unhealthy"
fi

# Check API
if curl -f http://localhost:3001/health > /dev/null 2>&1; then
    echo "✅ API Server: healthy"
else
    echo "❌ API Server: unhealthy"
fi

# Check AI service
if curl -f http://localhost:8000/health > /dev/null 2>&1; then
    echo "✅ AI Service: healthy"
else
    echo "❌ AI Service: unhealthy"
fi

# Check PostgreSQL
if docker-compose exec -T postgres pg_isready -U haunthub > /dev/null 2>&1; then
    echo "✅ PostgreSQL: healthy"
else
    echo "❌ PostgreSQL: unhealthy"
fi

# Check Redis
if docker-compose exec -T redis redis-cli ping > /dev/null 2>&1; then
    echo "✅ Redis: healthy"
else
    echo "❌ Redis: unhealthy"
fi

echo ""
echo "========================================="
echo "  Deployment Complete!"
echo "========================================="
echo ""
echo "  Frontend:    http://localhost"
echo "  API Server:  http://localhost:3001"
echo "  AI Service:  http://localhost:8000"
echo "  AI Docs:     http://localhost:8000/docs"
echo ""
echo "View logs: docker-compose logs -f"
echo "Stop services: docker-compose down"
echo ""
