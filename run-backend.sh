#!/bin/bash
# Run Backend - Linux/macOS

echo "Starting Employee Management System Backend..."
echo ""

cd backend

# Check if port 8080 is in use
if lsof -Pi :8080 -sTCP:LISTEN -t >/dev/null ; then
    echo "Port 8080 is already in use."
    echo "Kill the process with: lsof -ti:8080 | xargs kill -9"
    exit 1
fi

echo "Starting Spring Boot application..."
mvn spring-boot:run

