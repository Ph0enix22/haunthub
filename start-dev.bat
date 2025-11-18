@echo off
echo ========================================
echo    Starting HauntHub Development
echo ========================================
echo.

echo [1/3] Checking for processes on port 3000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
    echo Found process on port 3000, killing it...
    taskkill /F /PID %%a 2>nul
)

echo [2/3] Starting backend server on port 3000...
start "HauntHub Backend" cmd /k "cd server && npm run dev"
echo Waiting for backend to start...
timeout /t 5 /nobreak > nul

echo [3/3] Starting frontend on port 5173...
start "HauntHub Frontend" cmd /k "npm run dev"

echo.
echo ========================================
echo    Servers Starting!
echo ========================================
echo.
echo Backend API:  http://localhost:3000
echo Frontend:     http://localhost:5173
echo.
echo Check the new terminal windows for logs
echo.
echo IMPORTANT: Wait 10 seconds for servers to fully start
echo Then open: http://localhost:5173
echo.
echo ========================================
echo.
echo Press any key to exit (servers will keep running)
pause > nul
