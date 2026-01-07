# How to Run Frontend and Backend Separately

This guide shows how to run the FastAPI backend and Next.js frontend in separate terminal windows.

## Prerequisites

- Python 3.9+ installed
- Node.js 18+ installed
- Your Neon database URL (already in `.env`)

---

## Method 1: Running Backend and Frontend in Separate Terminals

### Step 1: Open First Terminal for Backend

1. Open a terminal/command prompt
2. Navigate to the backend directory:

```bash
cd CRUD/backend
```

3. Create a Python virtual environment:

**Windows**:
```bash
python -m venv venv
venv\Scripts\activate
```

**macOS/Linux**:
```bash
python -m venv venv
source venv/bin/activate
```

After activation, you should see `(venv)` at the beginning of your terminal prompt.

4. Install backend dependencies:

```bash
# Using UV (recommended)
uv pip install -e .

# OR using pip
pip install -e .
```

Wait for installation to complete (takes 1-2 minutes).

5. Initialize the database:

```bash
python -c "from database import create_db_and_tables; create_db_and_tables()"
```

You should see:
```
INFO:__main__:Database tables created successfully
```

6. Start the FastAPI server:

```bash
python main.py
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Application startup complete
```

**✅ Backend is now running at `http://localhost:8000`**

---

### Step 2: Open Second Terminal for Frontend

1. **Keep the first terminal running** with backend server
2. Open a **new terminal/command prompt** window
3. Navigate to the frontend directory:

```bash
cd CRUD/frontend
```

4. Install frontend dependencies:

```bash
npm install
```

This will take 2-3 minutes. Wait for it to complete.

5. Start the Next.js development server:

```bash
npm run dev
```

You should see:
```
> ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

**✅ Frontend is now running at `http://localhost:3000`**

---

## Method 2: Using VSCode Terminal Groups (Easiest)

If you're using **Visual Studio Code**, you can run both servers in one window:

1. Open VSCode and open the project folder: `CRUD`
2. Open terminal: `Ctrl + `` (backtick)
3. In the terminal, split it:
   - Click the split terminal icon (or press `Ctrl + \`)
   - Now you have 2 terminal panes

**Left Pane - Backend**:
```bash
cd backend
python -m venv venv

# Activate venv
venv\Scripts\activate          # Windows
source venv/bin/activate       # macOS/Linux

uv pip install -e .
python -c "from database import create_db_and_tables; create_db_and_tables()"
python main.py
```

**Right Pane - Frontend**:
```bash
cd frontend
npm install
npm run dev
```

Now you can see both servers running side by side!

---

## Method 3: Using Windows PowerShell (Windows Users)

If you prefer PowerShell, follow these steps:

### Terminal 1 - Backend
```powershell
cd CRUD\backend
python -m venv venv
.\venv\Scripts\Activate.ps1
uv pip install -e .
python -c "from database import create_db_and_tables; create_db_and_tables()"
python main.py
```

### Terminal 2 - Frontend
```powershell
cd CRUD\frontend
npm install
npm run dev
```

---

## Complete Step-by-Step Walkthrough

### Window 1: Backend Setup & Run

```bash
# Step 1: Navigate to backend
cd path/to/CRUD/backend

# Step 2: Create virtual environment
python -m venv venv

# Step 3: Activate virtual environment
# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate

# Step 4: Install dependencies (takes ~1-2 minutes)
uv pip install -e .

# Step 5: Initialize database (creates table)
python -c "from database import create_db_and_tables; create_db_and_tables()"

# Step 6: Start the server
python main.py

# Expected output:
# INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
# INFO:     Application startup complete

# KEEP THIS TERMINAL RUNNING
```

### Window 2: Frontend Setup & Run (Open new terminal)

```bash
# Step 1: Navigate to frontend
cd path/to/CRUD/frontend

# Step 2: Install dependencies (takes ~2-3 minutes)
npm install

# Step 3: Start development server
npm run dev

# Expected output:
# ready - started server on 0.0.0.0:3000, url: http://localhost:3000
# ✓ Ready in 2.5s

# KEEP THIS TERMINAL RUNNING
```

---

## Accessing Your Application

Once both servers are running:

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | Task management UI |
| Backend | http://localhost:8000 | REST API |
| API Docs | http://localhost:8000/docs | Interactive API documentation |

---

## Testing the Setup

### 1. Check Backend is Working

Open your browser and visit: **http://localhost:8000**

Expected response:
```json
{
  "status": "ok",
  "message": "Task CRUD API is running"
}
```

Or visit API docs: **http://localhost:8000/docs**

### 2. Check Frontend is Working

Open your browser and visit: **http://localhost:3000**

You should see:
- Task Management dashboard
- Statistics cards
- Filter controls
- "New Task" button
- Empty task list (first time)

### 3. Create a Test Task

1. Click "New Task" button
2. Fill in:
   - Title: "Test Task"
   - Description: "This is a test"
   - Status: "pending"
   - Priority: "high"
3. Click "Create"
4. ✅ Task should appear in the list
5. ✅ Data should be saved to Neon database

---

## Common Issues & Fixes

### Issue 1: "Port 8000 already in use" (Backend)

**Solution**:
```bash
# Change port in backend/.env
API_PORT=8001

# Then run
python main.py
```

Then update frontend to use new port:
```bash
# In frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8001
```

### Issue 2: "Port 3000 already in use" (Frontend)

**Solution**:
```bash
npm run dev -- -p 3001
```

Then update backend CORS:
```bash
# In backend/.env
CORS_ORIGINS=["http://localhost:3001", "http://localhost:8000"]

# Restart backend
```

### Issue 3: "Module not found" (Backend)

**Solution**:
```bash
# Make sure you're in the correct directory
cd CRUD/backend

# Reinstall dependencies
pip install -e .
```

### Issue 4: "npm: command not found"

**Solution**:
- Install Node.js from https://nodejs.org/
- Restart your terminal
- Verify with: `node --version`

### Issue 5: "python: command not found"

**Solution**:
- Install Python from https://www.python.org/
- Restart your terminal
- Verify with: `python --version`

### Issue 6: "Cannot connect to API from Frontend"

**Solution**:
1. Check backend is running (see http://localhost:8000)
2. Check NEXT_PUBLIC_API_URL in `frontend/.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```
3. Restart frontend: `npm run dev`
4. Check browser console (F12) for errors

### Issue 7: Virtual environment not activating

**Windows**:
```powershell
# If venv\Scripts\activate doesn't work, try:
.\venv\Scripts\Activate.ps1

# If that fails (execution policy), run:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**macOS/Linux**:
```bash
# Make sure file is executable
chmod +x venv/bin/activate

# Then activate
source venv/bin/activate
```

---

## Detailed Commands Reference

### Backend Commands

```bash
# Navigate to backend
cd CRUD/backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (macOS/Linux)
source venv/bin/activate

# Install dependencies with UV
uv pip install -e .

# Install dependencies with pip
pip install -e .

# Initialize database
python -c "from database import create_db_and_tables; create_db_and_tables()"

# Run server
python main.py

# Or use uvicorn directly
uvicorn main:app --reload

# Or use Makefile (if make is installed)
make run

# Deactivate virtual environment
deactivate
```

### Frontend Commands

```bash
# Navigate to frontend
cd CRUD/frontend

# Install dependencies
npm install

# Start development server (port 3000)
npm run dev

# Start on different port
npm run dev -- -p 3001

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Format code
npm run format

# Clean installation
rm -rf node_modules
npm install
npm run dev
```

---

## Environment Variables Checklist

### Backend (.env)
```bash
# File: CRUD/backend/.env

DATABASE_URL=postgresql://neondb_owner:npg_XqKZkusj21og@ep-cold-meadow-a4wvm3h7-pooler.us-east-1.aws.neon.tech/testing-db?sslmode=require&channel_binding=require

API_HOST=0.0.0.0
API_PORT=8000
API_RELOAD=true
LOG_LEVEL=info
CORS_ORIGINS=["http://localhost:3000", "http://localhost:8000"]
```

### Frontend (.env.local)
```bash
# File: CRUD/frontend/.env.local

NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## Terminal Output Expectations

### Backend Terminal (Expected Output)

```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Application startup complete
```

When you make requests, you'll see:
```
INFO:     127.0.0.1:54321 - "POST /api/tasks HTTP/1.1" 200 OK
INFO:     127.0.0.1:54322 - "GET /api/tasks HTTP/1.1" 200 OK
```

### Frontend Terminal (Expected Output)

```
> task-crud-frontend@1.0.0 dev
> next dev

  ▲ Next.js 14.0.4
  - Local:        http://localhost:3000
  - Environments: .env.local

 ✓ Ready in 2.5s
```

---

## Workflow During Development

### While Developing Backend:
1. Backend terminal is running `python main.py`
2. Edit files in `backend/` directory
3. Server auto-reloads with changes (because of `--reload` flag)
4. Check console for errors

### While Developing Frontend:
1. Frontend terminal is running `npm run dev`
2. Edit files in `frontend/` directory
3. Next.js auto-reloads in browser
4. See changes immediately (hot reload)

### Both Servers Running:
1. Backend terminal shows API requests
2. Frontend terminal shows build updates
3. Browser shows UI updates
4. Open DevTools (F12) to debug

---

## Stopping the Servers

### To Stop Backend:
In the backend terminal, press:
```
Ctrl + C
```

### To Stop Frontend:
In the frontend terminal, press:
```
Ctrl + C
```

### To Deactivate Virtual Environment:
In the backend terminal, run:
```bash
deactivate
```

---

## Quick Reference Card

```
╔════════════════════════════════════════════════════════════╗
║           RUNNING BACKEND AND FRONTEND SEPARATELY          ║
╠════════════════════════════════════════════════════════════╣
║                                                             ║
║  TERMINAL 1 - BACKEND:                                    ║
║  ├─ cd CRUD/backend                                       ║
║  ├─ python -m venv venv                                   ║
║  ├─ venv\Scripts\activate        (Windows)                ║
║  ├─ source venv/bin/activate     (macOS/Linux)            ║
║  ├─ uv pip install -e .                                   ║
║  ├─ python -c "from database import create_db_and_tables; ║
║  │   create_db_and_tables()"                              ║
║  └─ python main.py                                        ║
║     ✅ Running on http://localhost:8000                   ║
║                                                             ║
║  TERMINAL 2 - FRONTEND:                                   ║
║  ├─ cd CRUD/frontend                                      ║
║  ├─ npm install                                           ║
║  └─ npm run dev                                           ║
║     ✅ Running on http://localhost:3000                   ║
║                                                             ║
║  ACCESS POINTS:                                           ║
║  • Frontend: http://localhost:3000                        ║
║  • Backend:  http://localhost:8000                        ║
║  • API Docs: http://localhost:8000/docs                   ║
║                                                             ║
╚════════════════════════════════════════════════════════════╝
```

---

## Success Indicators

✅ **Backend Successfully Running When**:
- Terminal shows "Uvicorn running on http://0.0.0.0:8000"
- Browser at http://localhost:8000 shows {"status": "ok", "message": "Task CRUD API is running"}
- http://localhost:8000/docs opens Swagger UI

✅ **Frontend Successfully Running When**:
- Terminal shows "Ready in X.Xs"
- Browser at http://localhost:3000 shows Task Management dashboard
- No errors in browser console (F12)

✅ **Both Working Together When**:
- Can create tasks via frontend UI
- Tasks appear instantly in the list
- Can see data in backend database
- Statistics update correctly
- No API errors in browser console

---

## Advanced: Running with Different Configurations

### Run Backend on Custom Port

```bash
# Terminal 1
cd CRUD/backend
# Edit .env
# Change: API_PORT=8001
python main.py

# Terminal 2
cd CRUD/frontend
# Edit .env.local
# Change: NEXT_PUBLIC_API_URL=http://localhost:8001
npm run dev
```

### Run Frontend on Custom Port

```bash
# Terminal 1
cd CRUD/backend
python main.py

# Terminal 2
cd CRUD/frontend
npm run dev -- -p 3001
```

### Run with Production Optimization

```bash
# Backend (production mode)
cd CRUD/backend
uvicorn main:app --host 0.0.0.0 --port 8000

# Frontend (production build)
cd CRUD/frontend
npm run build
npm start
```

---

## Debugging Tips

### See Detailed Backend Logs

```bash
# In backend/.env, change:
LOG_LEVEL=debug

# Restart backend
python main.py
```

### See Frontend Console Errors

1. Open browser: http://localhost:3000
2. Press F12 to open DevTools
3. Go to Console tab
4. Look for red error messages

### Test API Directly

```bash
# In any terminal or use Postman/Insomnia
curl http://localhost:8000/

# Expected: {"status":"ok","message":"Task CRUD API is running"}
```

### Check Database Connection

```bash
# In backend terminal
python -c "from database import engine; engine.connect(); print('Connected!')"
```

---

## Performance Tips

1. **Keep virtual environment activated** - Don't forget to activate venv before running backend
2. **Install once, run many times** - Don't reinstall npm packages every time
3. **Use npm cache** - Run `npm cache clean --force` if packages are acting weird
4. **Close unused apps** - Free up resources for development servers
5. **Monitor terminal output** - Check for warnings/errors in real-time

---

## Summary

To run backend and frontend separately:

1. **Open Terminal 1** → Go to `CRUD/backend` → Activate venv → Install deps → Run `python main.py`
2. **Open Terminal 2** → Go to `CRUD/frontend` → Install deps → Run `npm run dev`
3. **Access** → Frontend at http://localhost:3000, Backend at http://localhost:8000
4. **Test** → Create a task and verify it works

Both terminals must stay open and running!

For more details, see:
- `QUICK_START.md` - Quick setup
- `README.md` - Full documentation
- `TESTING_GUIDE.md` - Testing procedures
