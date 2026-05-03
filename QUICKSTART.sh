#!/bin/bash

# Quick Start Guide - Vietnamese Mountain Tour Website
# This script helps you get the application running quickly

echo "🏔️  Vietnamese Mountain Tour - Quick Start"
echo "=========================================="
echo ""

# Step 1: Check if Node.js is installed
echo "📦 Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it from https://nodejs.org"
    exit 1
fi
echo "✅ Node.js $(node --version) found"
echo ""

# Step 2: Check if MongoDB is running
echo "🗄️  Checking MongoDB..."
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB CLI not found. Make sure MongoDB is running:"
    echo "   - Local: mongod"
    echo "   - Or use MongoDB Atlas (update MONGO_URI in .env)"
fi
echo ""

# Step 3: Install dependencies
echo "📥 Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi
echo "✅ Dependencies installed"
echo ""

# Step 4: Check .env file
echo "⚙️  Checking environment configuration..."
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cat > .env << EOF
MONGO_URI=mongodb://localhost:27017/vietnam-tour
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5000
EOF
    echo "✅ .env file created"
    echo "   📝 Note: Update MONGO_URI if using MongoDB Atlas"
else
    echo "✅ .env file exists"
fi
echo ""

# Step 5: Seed database
echo "🌱 Seeding database with sample data..."
npm run seed
if [ $? -ne 0 ]; then
    echo "⚠️  Database seeding failed. Make sure MongoDB is running."
fi
echo ""

# Step 6: Start the server
echo "🚀 Starting server..."
echo "   🌐 Application: http://localhost:5000"
echo "   📄 Home page: http://localhost:5000/"
echo "   🎫 Tours: http://localhost:5000/tours"
echo "   ℹ️  About: http://localhost:5000/about"
echo "   📧 Contact: http://localhost:5000/contact"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
