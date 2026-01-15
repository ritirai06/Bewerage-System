#!/bin/bash

# Quick Start Script for AI Recommendation Service
# This script sets up and runs the Python AI service

echo "🚀 Starting AI Beverage Recommendation Service..."
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.10 or higher."
    exit 1
fi

# Check Python version
PYTHON_VERSION=$(python3 --version | cut -d' ' -f2 | cut -d'.' -f1,2)
echo "✅ Python version: $PYTHON_VERSION"

# Navigate to AI service directory
cd "$(dirname "$0")/ai-recommendation-service"

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "📥 Installing dependencies..."
pip install -r requirements.txt --quiet

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  Warning: MongoDB doesn't appear to be running."
    echo "   Please start MongoDB with: sudo systemctl start mongod"
    echo ""
fi

# Run the service
echo "✨ Starting AI Recommendation Service on port 8000..."
echo "📚 API Documentation: http://localhost:8000/docs"
echo ""

python main.py
