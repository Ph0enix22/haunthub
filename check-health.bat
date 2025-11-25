@echo off
echo.
echo ========================================
echo   HauntHub Health Check
echo ========================================
echo.

echo Checking Node.js...
node --version
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found!
    pause
    exit /b 1
)

echo.
echo Checking npm...
npm --version
if %errorlevel% neq 0 (
    echo ERROR: npm not found!
    pause
    exit /b 1
)

echo.
echo Checking dependencies...
if not exist "node_modules" (
    echo WARNING: Frontend dependencies not installed
    echo Run: npm install
) else (
    echo ✓ Frontend dependencies OK
)

if not exist "server\node_modules" (
    echo WARNING: Backend dependencies not installed
    echo Run: cd server && npm install
) else (
    echo ✓ Backend dependencies OK
)

echo.
echo Checking critical files...
if exist "src\App.tsx" (echo ✓ App.tsx) else (echo ✗ App.tsx MISSING)
if exist "src\main.tsx" (echo ✓ main.tsx) else (echo ✗ main.tsx MISSING)
if exist "server\index.js" (echo ✓ server/index.js) else (echo ✗ server/index.js MISSING)
if exist ".env" (echo ✓ .env) else (echo ⚠ .env not found - copy from .env.example)

echo.
echo Checking ports...
netstat -ano | findstr :3000 >nul
if %errorlevel% equ 0 (
    echo ⚠ Port 3000 is in use
) else (
    echo ✓ Port 3000 available
)

netstat -ano | findstr :5173 >nul
if %errorlevel% equ 0 (
    echo ⚠ Port 5173 is in use
) else (
    echo ✓ Port 5173 available
)

echo.
echo ========================================
echo   Health Check Complete
echo ========================================
echo.
echo To start the app:
echo   1. Backend: cd server ^&^& npm run dev
echo   2. Frontend: npm run dev
echo.
echo Or use: restart-all.bat
echo.
pause
