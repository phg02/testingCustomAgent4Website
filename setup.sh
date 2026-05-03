#!/bin/bash

# Vietnamese Mountain Tour Website - Backend Setup & Test Script
# This script helps set up and test the backend API

set -e  # Exit on error

echo "╔════════════════════════════════════════════════════════════╗"
echo "║  Vietnamese Mountain Tour - Backend Setup & Test Script   ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}➜${NC} $1"
}

print_success() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

print_info() {
    echo -e "${YELLOW}ℹ${NC} $1"
}

# Step 1: Check Node.js
print_status "Checking Node.js installation..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    print_success "Node.js $NODE_VERSION is installed"
else
    print_error "Node.js is not installed. Please install Node.js 16+ from https://nodejs.org/"
    exit 1
fi

# Step 2: Check npm
print_status "Checking npm installation..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    print_success "npm $NPM_VERSION is installed"
else
    print_error "npm is not installed"
    exit 1
fi

# Step 3: Install dependencies
print_status "Installing dependencies..."
if npm install; then
    print_success "Dependencies installed successfully"
else
    print_error "Failed to install dependencies"
    exit 1
fi

# Step 4: Check MongoDB
print_status "Checking MongoDB..."
if command -v mongosh &> /dev/null; then
    print_success "MongoDB CLI is available"
    print_info "Make sure MongoDB server is running locally or configure MONGO_URI in .env"
else
    print_info "MongoDB CLI not found - using connection from .env file"
    print_info "MongoDB Atlas: mongodb+srv://user:password@cluster.mongodb.net/database"
    print_info "Local MongoDB: mongodb://localhost:27017/vietnam-tour"
fi

# Step 5: Setup environment
print_status "Setting up environment..."
if [ ! -f ".env" ]; then
    print_info "Creating .env file from .env.example..."
    cp .env.example .env
    print_success ".env file created"
    print_info "Please edit .env and set MONGO_URI if using local/custom MongoDB"
else
    print_success ".env file already exists"
fi

# Step 6: Seed database (optional)
read -p "Do you want to seed the database with sample data? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    print_status "Seeding database..."
    if npm run seed; then
        print_success "Database seeded successfully"
    else
        print_error "Failed to seed database - check MongoDB connection"
        exit 1
    fi
fi

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║              Setup Complete!                               ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Display next steps
print_info "Next steps:"
echo ""
echo "  1. Start the development server:"
echo "     ${GREEN}npm run dev${NC}"
echo ""
echo "  2. Server will run on: ${BLUE}http://localhost:5000${NC}"
echo ""
echo "  3. Test API endpoints:"
echo "     ${GREEN}curl http://localhost:5000/health${NC}"
echo "     ${GREEN}curl http://localhost:5000/api/tours${NC}"
echo ""
echo "  4. View API documentation:"
echo "     Open ${BLUE}API_DOCUMENTATION.md${NC}"
echo ""
echo "  5. Learn backend development:"
echo "     Open ${BLUE}BACKEND_GUIDE.md${NC}"
echo ""

# Quick test
read -p "Run quick API tests now? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    print_status "Starting quick tests..."
    echo ""
    
    # Start server in background
    npm run dev &
    SERVER_PID=$!
    
    # Wait for server to start
    sleep 3
    
    # Run tests
    print_status "Testing health endpoint..."
    if curl -s http://localhost:5000/health | grep -q "OK"; then
        print_success "Health check passed"
    else
        print_error "Health check failed"
    fi
    
    print_status "Testing tours endpoint..."
    TOURS=$(curl -s http://localhost:5000/api/tours)
    if echo "$TOURS" | grep -q "success"; then
        print_success "Tours endpoint working"
        echo "$TOURS" | head -20
    else
        print_error "Tours endpoint failed"
    fi
    
    # Stop server
    kill $SERVER_PID 2>/dev/null || true
    
    echo ""
    print_success "Quick tests completed!"
fi

echo ""
echo "════════════════════════════════════════════════════════════"
