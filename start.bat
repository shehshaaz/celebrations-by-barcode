@echo off
echo ========================================
echo  Celebrations by Barcode
echo  Premium Wedding Fashion Platform
echo ========================================
echo.
echo Starting Backend Server...
start cmd /k "cd backend && npm start"
timeout /t 3 /nobreak >nul
echo.
echo Starting Frontend Server...
start cmd /k "npm run dev"
echo.
echo ========================================
echo  Both servers are starting!
echo  Frontend: http://localhost:5173
echo  Backend:  http://localhost:5000
echo ========================================
echo.
pause
