@echo off
REM Run Backend - Windows

echo Starting Employee Management System Backend...
echo.

cd backend

echo Checking if port 8080 is available...
netstat -ano | findstr :8080 >nul
if %ERRORLEVEL% EQU 0 (
    echo Port 8080 is already in use.
    echo Use: netstat -ano | findstr :8080
    echo Then: taskkill /PID ^<PID^> /F
    exit /b 1
)

echo Starting Spring Boot application...
call mvn spring-boot:run
