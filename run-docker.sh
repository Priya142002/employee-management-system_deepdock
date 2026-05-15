#!/bin/bash
# Docker run script - Linux/macOS

echo "========================================="
echo "Starting Employee Management System"
echo "Using Docker Compose"
echo "========================================="
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "Docker is not installed. Please install Docker."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "Docker Compose is not installed. Please install Docker Compose."
    exit 1
fi

echo "Starting services..."
echo ""

# Start services
docker-compose up -d

echo ""
echo "========================================="
echo "Services started!"
echo "========================================="
echo ""
echo "Frontend: http://localhost:5173"
echo "Backend: http://localhost:8080"
echo "MySQL: localhost:3306"
echo ""
echo "View logs: docker-compose logs -f"
echo "Stop services: docker-compose down"
echo ""
