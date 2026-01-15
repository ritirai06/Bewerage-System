#!/bin/bash

# --- Smart Beverage Serving System: All-in-One Run Script ---

# Get the absolute path of the project root
PROJECT_ROOT="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

echo "--------------------------------------------------------"
echo "🚀 Starting Smart Beverage Serving System Setup & Run"
echo "--------------------------------------------------------"

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# 1. Prerequisite Checks
echo "🔍 Checking prerequisites..."

if ! command_exists node; then
    echo "❌ Node.js is not installed. Please install Node.js."
    exit 1
fi

if ! command_exists python3; then
    echo "❌ Python 3 is not installed. Please install Python 3."
    exit 1
fi

if ! command_exists mongod && ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  Warning: MongoDB doesn't appear to be running."
    echo "   Please start MongoDB with: sudo systemctl start mongod"
fi

# 2. Backend Setup
echo ""
echo "📦 [1/3] Setting up Node.js Backend..."
cd "$PROJECT_ROOT/server"
if [ ! -d "node_modules" ]; then
    echo "  📥 Installing backend dependencies..."
    npm install --quiet
fi

echo "  🌱 Seeding database..."
npm run seed

# 3. AI Service Setup
echo ""
echo "📦 [2/3] Setting up Python AI Service..."
cd "$PROJECT_ROOT/ai-recommendation-service"
if [ ! -d "venv" ]; then
    echo "  📦 Creating virtual environment..."
    python3 -m venv venv
fi

echo "  🔧 Activating venv and installing dependencies..."
source venv/bin/activate
pip install -r requirements.txt --quiet

# 4. Frontend Setup
echo ""
echo "📦 [3/3] Setting up React Frontend..."
cd "$PROJECT_ROOT/frontend"
if [ ! -d "node_modules" ]; then
    echo "  📥 Installing frontend dependencies..."
    npm install --quiet
fi

# 5. Execution
echo ""
echo "✨ Starting all services in parallel..."
echo "--------------------------------------------------------"

# Start Backend
cd "$PROJECT_ROOT/server"
npm run dev > "$PROJECT_ROOT/server.log" 2>&1 &
BACKEND_PID=$!
echo "📡 Node.js Backend starting... (Log: server.log)"

# Start AI Service
cd "$PROJECT_ROOT/ai-recommendation-service"
source venv/bin/activate
python main.py > "$PROJECT_ROOT/ai_service.log" 2>&1 &
AI_PID=$!
echo "🤖 Python AI Service starting... (Log: ai_service.log)"

# Start Frontend
cd "$PROJECT_ROOT/frontend"
npm run dev > "$PROJECT_ROOT/frontend.log" 2>&1 &
FRONTEND_PID=$!
echo "🌐 React Frontend starting... (Log: frontend.log)"

echo "--------------------------------------------------------"
echo "✅ All services are launching!"
echo "🔗 Frontend: http://localhost:3000"
echo "🔗 Backend API: http://localhost:5000"
echo "🔗 AI Service: http://localhost:8000"
echo "--------------------------------------------------------"
echo "💡 Press Ctrl+C to stop all services."

# Cleanup function on exit
cleanup() {
    echo ""
    echo "🛑 Stopping all services..."
    kill $BACKEND_PID $AI_PID $FRONTEND_PID 2>/dev/null
    echo "👋 Done. Have a great day!"
    exit
}

trap cleanup INT TERM

# Keep the script running
wait
