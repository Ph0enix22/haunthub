@echo off
echo ========================================
echo   HauntHub - Starting All Services
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python not found. Please install Python 3.10+
    pause
    exit /b 1
)

REM Check if Node is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js not found. Please install Node.js
    pause
    exit /b 1
)

echo [1/4] Installing Node.js dependencies...
call npm install
cd server
call npm install
cd ..

echo.
echo [2/4] Installing Python dependencies...
cd ai-service
pip install -r requirements.txt
cd ..

echo.
echo [3/4] Starting AI Service (Python FastAPI)...
start "HauntHub AI Service" cmd /k "cd ai-service && python main.py"
timeout /t 3 /nobreak >nul

echo.
echo [4/4] Starting Node.js API Server...
start "HauntHub API Server" cmd /k "cd server && npm run dev"
timeout /t 3 /nobreak >nul

echo.
echo [5/5] Starting Frontend (Vite)...
start "HauntHub Frontend" cmd /k "npm run dev"

echo.
echo ========================================
echo   All Services Started!
echo ========================================
echo.
echo   Frontend:    http://localhost:5173
echo   API Server:  http://localhost:3001
echo   AI Service:  http://localhost:8000
echo.
echo Press any key to open browser...
pause >nul
start http://localhost:5173
