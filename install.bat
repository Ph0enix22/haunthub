@echo off
echo ========================================
echo    HauntHub Installation Script
echo ========================================
echo.

echo [1/3] Installing frontend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b 1
)
echo Frontend dependencies installed successfully!
echo.

echo [2/3] Installing backend dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend installation failed!
    cd ..
    pause
    exit /b 1
)
cd ..
echo Backend dependencies installed successfully!
echo.

echo [3/3] Setup complete!
echo.
echo ========================================
echo    Installation Complete!
echo ========================================
echo.
echo To start the application:
echo   1. Open a terminal and run: cd server ^&^& npm run dev
echo   2. Open another terminal and run: npm run dev
echo   3. Visit http://localhost:5173
echo.
echo Happy Haunting! 👻
echo.
pause
