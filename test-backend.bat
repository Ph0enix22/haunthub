@echo off
echo.
echo ========================================
echo   Testing Backend Server
echo ========================================
echo.

echo Killing any process on port 3000...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000 ^| findstr LISTENING') do taskkill /F /PID %%a 2>nul
timeout /t 2 /nobreak >nul

echo.
echo Starting fresh backend server...
cd server
start "HauntHub Backend" cmd /k "npm run dev"

echo.
echo Waiting for server to start...
timeout /t 5 /nobreak >nul

echo.
echo Testing health endpoint...
curl http://localhost:3000/health

echo.
echo Testing registration...
curl -X POST http://localhost:3000/api/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Test User\",\"email\":\"test@haunthub.com\",\"password\":\"password123\"}"

echo.
echo.
echo ========================================
echo   Backend is ready!
echo ========================================
echo.
echo Try logging in with:
echo   Email: test@haunthub.com
echo   Password: password123
echo.
pause
