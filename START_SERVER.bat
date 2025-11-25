@echo off
cls
echo.
echo ========================================
echo   HauntHub Server Startup
echo ========================================
echo.

cd server

echo [1/3] Checking dependencies...
if not exist "node_modules" (
    echo Installing server dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install dependencies
        pause
        exit /b 1
    )
) else (
    echo ✓ Dependencies OK
)

echo.
echo [2/3] Checking environment...
if not exist ".env" (
    if exist "../.env" (
        echo ✓ Using root .env file
    ) else (
        echo WARNING: No .env file found
        echo Create .env from .env.example if needed
    )
) else (
    echo ✓ .env file found
)

echo.
echo [3/3] Starting server...
echo.
echo ========================================
echo   Server starting on port 3000
echo   Press Ctrl+C to stop
echo ========================================
echo.

npm run dev
