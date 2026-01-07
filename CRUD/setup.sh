#!/bin/bash

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Task CRUD Application - Setup Script${NC}"
echo -e "${BLUE}========================================${NC}\n"

# Check if Python is installed
echo -e "${YELLOW}Checking Python installation...${NC}"
if command -v python &> /dev/null; then
    PYTHON_VERSION=$(python --version 2>&1 | awk '{print $2}')
    echo -e "${GREEN}✓ Python ${PYTHON_VERSION} found${NC}\n"
else
    echo -e "${RED}✗ Python not found. Please install Python 3.9+${NC}"
    exit 1
fi

# Check if Node.js is installed
echo -e "${YELLOW}Checking Node.js installation...${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js ${NODE_VERSION} found${NC}\n"
else
    echo -e "${RED}✗ Node.js not found. Please install Node.js 18+${NC}"
    exit 1
fi

# Setup Backend
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Setting up Backend...${NC}"
echo -e "${BLUE}========================================${NC}\n"

cd backend

echo -e "${YELLOW}Installing backend dependencies...${NC}"
if command -v uv &> /dev/null; then
    echo -e "${BLUE}Using UV for package management${NC}"
    uv pip install -e .
else
    echo -e "${BLUE}Using pip for package management${NC}"
    pip install -e .
fi

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Backend dependencies installed${NC}\n"
else
    echo -e "${RED}✗ Failed to install backend dependencies${NC}"
    exit 1
fi

echo -e "${YELLOW}Initializing database...${NC}"
python -c "from database import create_db_and_tables; create_db_and_tables()"

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Database initialized with task_operation table${NC}\n"
else
    echo -e "${RED}✗ Failed to initialize database${NC}"
    exit 1
fi

cd ..

# Setup Frontend
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Setting up Frontend...${NC}"
echo -e "${BLUE}========================================${NC}\n"

cd frontend

echo -e "${YELLOW}Installing frontend dependencies...${NC}"
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Frontend dependencies installed${NC}\n"
else
    echo -e "${RED}✗ Failed to install frontend dependencies${NC}"
    exit 1
fi

cd ..

# Setup complete
echo -e "${BLUE}========================================${NC}"
echo -e "${GREEN}✓ Setup Complete!${NC}"
echo -e "${BLUE}========================================${NC}\n"

echo -e "${YELLOW}Next steps:${NC}\n"
echo -e "${BLUE}1. Start the Backend:${NC}"
echo -e "   cd backend"
echo -e "   make run"
echo -e "   or: python main.py\n"

echo -e "${BLUE}2. Start the Frontend (in another terminal):${NC}"
echo -e "   cd frontend"
echo -e "   npm run dev\n"

echo -e "${BLUE}3. Access the application:${NC}"
echo -e "   Frontend: ${GREEN}http://localhost:3000${NC}"
echo -e "   Backend: ${GREEN}http://localhost:8000${NC}"
echo -e "   API Docs: ${GREEN}http://localhost:8000/docs${NC}\n"

echo -e "${YELLOW}Environment Configuration:${NC}"
echo -e "   Backend: ${GREEN}backend/.env${NC} (already configured)"
echo -e "   Frontend: ${GREEN}frontend/.env.local${NC} (already configured)\n"

echo -e "${YELLOW}Database:${NC}"
echo -e "   Connection: Neon PostgreSQL"
echo -e "   Table: ${GREEN}task_operation${NC}\n"

echo -e "${GREEN}Happy coding!${NC}\n"
