@echo off
echo ========================================
echo    Testing HauntHub Credentials
echo ========================================
echo.

echo [1/3] Testing Backend Health...
curl -s http://localhost:3000/health
if %errorlevel% neq 0 (
    echo.
    echo ❌ Backend is NOT running!
    echo    Start it with: cd server ^&^& npm run dev
    pause
    exit /b 1
)
echo.
echo ✅ Backend is running!
echo.

echo [2/3] Testing Registration...
echo Registering: test-user@haunthub.com / password123
curl -X POST http://localhost:3000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Test User\",\"email\":\"test-user@haunthub.com\",\"password\":\"password123\"}"
echo.
echo.

echo [3/3] Testing Login...
echo Logging in: test-user@haunthub.com / password123
curl -X POST http://localhost:3000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test-user@haunthub.com\",\"password\":\"password123\"}"
echo.
echo.

echo ========================================
echo    Test Complete
echo ========================================
echo.
echo If you see tokens above, authentication is working!
echo.
echo Now try in browser:
echo 1. Go to: http://localhost:5173/register
echo 2. Use: test@haunthub.com / password123
echo.
pause
