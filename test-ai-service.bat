@echo off
echo ========================================
echo   Testing HauntHub AI Service
echo ========================================
echo.

echo [1/3] Testing Health Check...
curl -s http://localhost:8000/health
echo.
echo.

echo [2/3] Generating Easy Phishing Email...
curl -s -X POST http://localhost:8000/generate-phishing -H "Content-Type: application/json" -d "{\"difficulty\": \"easy\", \"context\": \"corporate\"}" | python -m json.tool
echo.
echo.

echo [3/3] Generating Medium Network Anomaly...
curl -s -X POST http://localhost:8000/generate-anomaly -H "Content-Type: application/json" -d "{\"difficulty\": \"medium\", \"traffic_type\": \"mixed\"}" | python -m json.tool
echo.
echo.

echo ========================================
echo   AI Service Test Complete!
echo ========================================
echo.
pause
