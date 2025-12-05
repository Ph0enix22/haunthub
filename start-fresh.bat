@echo off
echo.
echo ========================================
echo   Starting HauntHub Fresh
echo ========================================
echo.

echo Killing all node processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Clearing user data...
del data\users.json 2>nul

echo.
echo Starting backend server...
cd server
start "HauntHub Backend" cmd /k "npm run dev"
cd ..

echo Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo.
echo Starting frontend...
start "HauntHub Frontend" cmd /k "npm run dev"

echo.
echo Waiting for servers to initialize...
timeout /t 5 /nobreak >nul

echo.
echo ========================================
echo   Servers Started!
echo ========================================
echo.
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:5173
echo.
echo Register a new account at:
echo http://localhost:5173/register
echo.
echo Use any credentials you want:
echo - Email: yourname@example.com
echo - Password: (8+ characters)
echo.
pause
