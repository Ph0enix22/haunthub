@echo off
echo ========================================
echo    Testing HauntHub Login System
echo ========================================
echo.

echo [1/4] Checking Backend Health...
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

echo [2/4] Registering Test User...
echo Email: test-login@haunthub.com
echo Password: password123
curl -X POST http://localhost:3000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Test User\",\"email\":\"test-login@haunthub.com\",\"password\":\"password123\"}"
echo.
echo.

echo [3/4] Testing Login...
echo Email: test-login@haunthub.com
echo Password: password123
curl -X POST http://localhost:3000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test-login@haunthub.com\",\"password\":\"password123\"}"
echo.
echo.

echo [4/4] Testing with Wrong Password...
echo Email: test-login@haunthub.com
echo Password: wrongpassword
curl -X POST http://localhost:3000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test-login@haunthub.com\",\"password\":\"wrongpassword\"}"
echo.
echo.

echo ========================================
echo    Test Complete
echo ========================================
echo.
echo If you see tokens in step 2 and 3, auth is working!
echo Step 4 should show "Invalid credentials" (expected)
echo.
echo Now try in browser:
echo 1. Go to: http://localhost:5173/register
echo 2. Use: test@haunthub.com / password123
echo 3. Should redirect to mansion
echo.
pause
