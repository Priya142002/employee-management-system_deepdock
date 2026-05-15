@echo off
REM Run Frontend - Windows

echo Starting Employee Management System Frontend...
echo.

cd frontend

echo Checking if port 5173 is available...
netstat -ano | findstr :5173 >nul
if %ERRORLEVEL% EQU 0 (
    echo Port 5173 is already in use.
    echo Use: netstat -ano | findstr :5173
    echo Then: taskkill /PID ^<PID^> /F
    exit /b 1
)

echo Starting Vite development server...
call npm run dev
