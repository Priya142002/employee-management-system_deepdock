#!/bin/bash
# Run Frontend - Linux/macOS

echo "Starting Employee Management System Frontend..."
echo ""

cd frontend

# Check if port 5173 is in use
if lsof -Pi :5173 -sTCP:LISTEN -t >/dev/null ; then
    echo "Port 5173 is already in use."
    echo "Kill the process with: lsof -ti:5173 | xargs kill -9"
    exit 1
fi

echo "Starting Vite development server..."
npm run dev
