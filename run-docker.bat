@echo off
REM Docker run script - Windows

echo.
echo =========================================
echo Starting Employee Management System
echo Using Docker Compose
echo =========================================
echo.

REM Check if Docker is installed
where docker >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Docker is not installed. Please install Docker Desktop.
    exit /b 1
)

REM Check if Docker Compose is installed
where docker-compose >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Docker Compose is not installed. Please install Docker Desktop.
    exit /b 1
)

echo Starting services...
echo.

REM Start services
call docker-compose up -d

echo.
echo =========================================
echo Services started!
echo =========================================
echo.
echo Frontend: http://localhost:5173
echo Backend: http://localhost:8080
echo MySQL: localhost:3306
echo.
echo View logs: docker-compose logs -f
echo Stop services: docker-compose down
echo.

pause
