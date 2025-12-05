@echo off
REM HauntHub Deployment Script (Windows)
REM =====================================

echo =========================================
echo   HauntHub Deployment
echo =========================================
echo.

REM Check if .env.production exists
if not exist .env.production (
    echo [ERROR] .env.production not found
    echo Please copy .env.production.example to .env.production and configure it
    pause
    exit /b 1
)

echo [OK] Environment file found
echo.

REM Check Docker is running
docker info >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Docker is not running
    echo Please start Docker Desktop
    pause
    exit /b 1
)

echo [OK] Docker is running
echo.

REM Build and start services
echo [1/3] Building Docker images...
docker-compose build

echo.
echo [2/3] Starting services...
docker-compose up -d

echo.
echo [3/3] Waiting for services to be healthy...
timeout /t 10 /nobreak >nul

echo.
echo Checking service health...
echo.

REM Check services
curl -f http://localhost/health >nul 2>&1
if errorlevel 1 (
    echo [!] Frontend: unhealthy
) else (
    echo [OK] Frontend: healthy
)

curl -f http://localhost:3001/health >nul 2>&1
if errorlevel 1 (
    echo [!] API Server: unhealthy
) else (
    echo [OK] API Server: healthy
)

curl -f http://localhost:8000/health >nul 2>&1
if errorlevel 1 (
    echo [!] AI Service: unhealthy
) else (
    echo [OK] AI Service: healthy
)

echo.
echo =========================================
echo   Deployment Complete!
echo =========================================
echo.
echo   Frontend:    http://localhost
echo   API Server:  http://localhost:3001
echo   AI Service:  http://localhost:8000
echo   AI Docs:     http://localhost:8000/docs
echo.
echo View logs: docker-compose logs -f
echo Stop services: docker-compose down
echo.
pause
