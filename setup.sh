#!/bin/bash
# Setup script for Employee Management System - Linux/macOS

set -e

echo "========================================="
echo "Employee Management System Setup"
echo "========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo "Checking prerequisites..."
echo ""

# Check Java
if command -v java &> /dev/null; then
    JAVA_VERSION=$(java -version 2>&1 | head -1)
    echo -e "${GREEN}✓${NC} Java found: $JAVA_VERSION"
else
    echo -e "${RED}✗${NC} Java not found. Please install Java 17+"
    exit 1
fi

# Check Maven
if command -v mvn &> /dev/null; then
    MAVEN_VERSION=$(mvn -v | head -1)
    echo -e "${GREEN}✓${NC} Maven found: $MAVEN_VERSION"
else
    echo -e "${RED}✗${NC} Maven not found. Please install Maven"
    exit 1
fi

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓${NC} Node.js found: $NODE_VERSION"
else
    echo -e "${RED}✗${NC} Node.js not found. Please install Node.js 16+"
    exit 1
fi

# Check MySQL
if command -v mysql &> /dev/null; then
    MYSQL_VERSION=$(mysql --version)
    echo -e "${GREEN}✓${NC} MySQL found: $MYSQL_VERSION"
else
    echo -e "${YELLOW}⚠${NC} MySQL not found. Please install MySQL 8.0+"
fi

echo ""
echo "========================================="
echo "Building Backend"
echo "========================================="
echo ""

cd backend

echo "Running Maven clean install..."
mvn clean install

echo ""
echo -e "${GREEN}✓ Backend built successfully${NC}"
echo ""

# Return to root
cd ..

echo "========================================="
echo "Setting up Frontend"
echo "========================================="
echo ""

cd frontend

echo "Installing npm dependencies..."
npm install

echo ""
echo -e "${GREEN}✓ Frontend setup completed${NC}"
echo ""

# Return to root
cd ..

echo "========================================="
echo "Setup Completed!"
echo "========================================="
echo ""
echo "Next steps:"
echo "1. Start MySQL: sudo systemctl start mysql"
echo "2. Create database: mysql -u root -p < database/init.sql"
echo "3. Start backend: cd backend && mvn spring-boot:run"
echo "4. Start frontend: cd frontend && npm run dev"
echo "5. Open browser: http://localhost:5173"
echo ""
