@echo off
cls
echo.
echo ========================================
echo   HauntHub Frontend Startup
echo ========================================
echo.

echo [1/3] Checking dependencies...
if not exist "node_modules" (
    echo Installing frontend dependencies...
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
    if exist ".env.example" (
        echo Creating .env from .env.example...
        copy .env.example .env
    ) else (
        echo WARNING: No .env file found
    )
) else (
    echo ✓ .env file found
)

echo.
echo [3/3] Starting frontend...
echo.
echo ========================================
echo   Frontend starting on port 5173
echo   Press Ctrl+C to stop
echo ========================================
echo.

npm run dev
