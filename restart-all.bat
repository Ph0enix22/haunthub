@echo off
echo.
echo ========================================
echo   HauntHub - Clean Restart
echo ========================================
echo.

echo Stopping any running servers...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo.
echo Installing dependencies...
cd server
call npm install
cd ..

echo.
echo Starting backend server...
start "HauntHub Backend" cmd /k "cd server && npm run dev"

timeout /t 3 /nobreak >nul

echo.
echo Starting frontend...
start "HauntHub Frontend" cmd /k "npm run dev"

echo.
echo ========================================
echo   Servers starting...
echo   Backend: http://localhost:3000
echo   Frontend: http://localhost:5173
echo ========================================
echo.
echo Press any key to close this window...
pause >nul
