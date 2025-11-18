@echo off
echo ========================================
echo    FIXING PORT CONFLICT
echo ========================================
echo.

echo [1/4] Killing ALL processes on port 3000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
    echo Killing PID %%a...
    taskkill /F /PID %%a 2>nul
)

echo.
echo [2/4] Killing ALL processes on port 5173...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5173 ^| findstr LISTENING') do (
    echo Killing PID %%a...
    taskkill /F /PID %%a 2>nul
)

echo.
echo Waiting 3 seconds for ports to clear...
timeout /t 3 /nobreak > nul

echo.
echo [3/4] Starting BACKEND on port 3000...
start "HauntHub Backend - Port 3000" cmd /k "cd server && echo Starting backend... && npm run dev"

echo.
echo Waiting 8 seconds for backend to fully start...
timeout /t 8 /nobreak > nul

echo.
echo [4/4] Starting FRONTEND on port 5173...
start "HauntHub Frontend - Port 5173" cmd /k "echo Starting frontend... && npm run dev"

echo.
echo ========================================
echo    SERVERS STARTING!
echo ========================================
echo.
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:5173
echo.
echo Wait 10 seconds, then open:
echo http://localhost:5173
echo.
echo Check the terminal windows for:
echo - Backend: "🎃 HauntHub server running on port 3000"
echo - Frontend: "Local: http://localhost:5173/"
echo.
echo ========================================
pause
