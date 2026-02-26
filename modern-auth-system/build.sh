#!/bin/bash

# Modern Auth System - Master Build Script
# This script handles cleaning, testing, and building the entire ecosystem.

set -e

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== Starting Modern Auth System Build ===${NC}"

# 1. Backend Clean & Build
echo -e "${GREEN}Building Backend Services...${NC}"
dotnet build backend/Backend.csproj
dotnet build user-service/UserService.csproj

# 2. Run Backend Tests
echo -e "${GREEN}Running Backend Unit Tests...${NC}"
dotnet test Backend.Tests/Backend.Tests.csproj --verbosity minimal

# 3. Frontend Build (Local check)
echo -e "${GREEN}Building Frontend Page (Local check)...${NC}"
cd frontend
npm install
npm run build
cd ..

# 4. Docker Orchestration
echo -e "${GREEN}Starting Docker Ecosystem...${NC}"
docker-compose down --remove-orphans
docker-compose up --build -d

echo -e "${BLUE}=== Build Successful! ===${NC}"
echo -e "Frontend: http://localhost:3000"
echo -e "API Gateway: http://localhost:5000"
echo -e "Documentation: /README.md"
