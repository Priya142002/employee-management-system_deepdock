@echo off
REM Setup script for Employee Management System - Windows

echo.
echo =========================================
echo Employee Management System Setup
echo =========================================
echo.

REM Check Java
where java >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] Java found
    java -version
) else (
    echo [ERROR] Java not found. Please install Java 17+
    exit /b 1
)

echo.

REM Check Maven
where mvn >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] Maven found
    mvn -version
) else (
    echo [ERROR] Maven not found. Please install Maven
    exit /b 1
)

echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] Node.js found
    node -v
) else (
    echo [ERROR] Node.js not found. Please install Node.js 16+
    exit /b 1
)

echo.

REM Check MySQL
where mysql >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] MySQL found
    mysql --version
) else (
    echo [WARNING] MySQL not found. Please install MySQL 8.0+
)

echo.
echo =========================================
echo Building Backend
echo =========================================
echo.

cd backend

echo Running Maven clean install...
call mvn clean install

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Backend build failed
    exit /b 1
)

echo [OK] Backend built successfully
echo.

cd ..

echo =========================================
echo Setting up Frontend
echo =========================================
echo.

cd frontend

echo Installing npm dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Frontend setup failed
    exit /b 1
)

echo [OK] Frontend setup completed
echo.

cd ..

echo =========================================
echo Setup Completed!
echo =========================================
echo.
echo Next steps:
echo 1. Start MySQL service (Services app or net start MySQL80)
echo 2. Create database: mysql -u root -p ^< database\init.sql
echo 3. Start backend: cd backend ^&^& mvn spring-boot:run
echo 4. Start frontend: cd frontend ^&^& npm run dev
echo 5. Open browser: http://localhost:5173
echo.

pause
