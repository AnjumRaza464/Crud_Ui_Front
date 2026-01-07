@echo off
setlocal enabledelayedexpansion

REM Color codes
set "BLUE=[34m"
set "GREEN=[32m"
set "YELLOW=[33m"
set "RED=[31m"
set "RESET=[0m"

echo.
echo ========================================
echo Task CRUD Application - Setup Script
echo ========================================
echo.

REM Check Python
echo Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo Error: Python not found. Please install Python 3.9+
    exit /b 1
) else (
    for /f "tokens=2" %%i in ('python --version 2^>^&1') do set PYTHON_VERSION=%%i
    echo Python !PYTHON_VERSION! found
    echo.
)

REM Check Node.js
echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo Error: Node.js not found. Please install Node.js 18+
    exit /b 1
) else (
    for /f "tokens=1" %%i in ('node --version') do set NODE_VERSION=%%i
    echo Node.js !NODE_VERSION! found
    echo.
)

REM Setup Backend
echo ========================================
echo Setting up Backend...
echo ========================================
echo.

cd backend

echo Installing backend dependencies...
python -m pip install -e .
if errorlevel 1 (
    echo Error: Failed to install backend dependencies
    cd ..
    exit /b 1
) else (
    echo Backend dependencies installed
    echo.
)

echo Initializing database...
python -c "from database import create_db_and_tables; create_db_and_tables()"
if errorlevel 1 (
    echo Error: Failed to initialize database
    cd ..
    exit /b 1
) else (
    echo Database initialized with task_operation table
    echo.
)

cd ..

REM Setup Frontend
echo ========================================
echo Setting up Frontend...
echo ========================================
echo.

cd frontend

echo Installing frontend dependencies...
call npm install
if errorlevel 1 (
    echo Error: Failed to install frontend dependencies
    cd ..
    exit /b 1
) else (
    echo Frontend dependencies installed
    echo.
)

cd ..

REM Setup complete
echo ========================================
echo Setup Complete!
echo ========================================
echo.

echo Next steps:
echo.
echo 1. Start the Backend:
echo    cd backend
echo    python main.py
echo.
echo 2. Start the Frontend (in another terminal):
echo    cd frontend
echo    npm run dev
echo.
echo 3. Access the application:
echo    Frontend: http://localhost:3000
echo    Backend: http://localhost:8000
echo    API Docs: http://localhost:8000/docs
echo.
echo Happy coding!
echo.

pause
