@echo off
echo ========================================
echo    HauntHub Server Status Check
echo ========================================
echo.

echo [1/3] Checking Backend (Port 3000)...
curl -s http://localhost:3000/health > nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Backend is running on port 3000
    curl -s http://localhost:3000/health
) else (
    echo ❌ Backend is NOT running on port 3000
    echo    Start it with: cd server ^&^& npm run dev
)

echo.
echo [2/3] Checking Frontend (Port 5173)...
curl -s http://localhost:5173 > nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Frontend is running on port 5173
) else (
    echo ❌ Frontend is NOT running on port 5173
    echo    Start it with: npm run dev
)

echo.
echo [3/3] Checking Processes...
echo.
echo Processes on port 3000:
netstat -ano | findstr :3000 | findstr LISTENING
echo.
echo Processes on port 5173:
netstat -ano | findstr :5173 | findstr LISTENING

echo.
echo ========================================
echo    Status Check Complete
echo ========================================
echo.
pause
