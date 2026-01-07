# Visual Setup Guide - Run Backend & Frontend Separately

## 🎯 Overall Architecture

```
Your Computer
├─ Terminal 1: Backend Server
│  ├─ cd CRUD/backend
│  ├─ python main.py
│  └─ Running on: http://localhost:8000
│
├─ Terminal 2: Frontend Server
│  ├─ cd CRUD/frontend
│  ├─ npm run dev
│  └─ Running on: http://localhost:3000
│
└─ Browser
   ├─ Open: http://localhost:3000 (Frontend)
   ├─ Connects to: http://localhost:8000 (Backend)
   └─ Interact with: Task Management App
```

---

## 📋 Step-by-Step Visual Workflow

### Step 1: Prepare Two Terminal Windows

```
┌─────────────────────────┐      ┌─────────────────────────┐
│   TERMINAL 1            │      │   TERMINAL 2            │
│   (For Backend)         │      │   (For Frontend)        │
│                         │      │                         │
│                         │      │                         │
│                         │      │                         │
│                         │      │                         │
└─────────────────────────┘      └─────────────────────────┘
```

### Step 2: Backend Setup

```
┌─────────────────────────────────────────────────────────────────┐
│   TERMINAL 1 - BACKEND SETUP                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  $ cd CRUD/backend                                              │
│  ✓ Now in backend directory                                     │
│                                                                  │
│  $ python -m venv venv                                          │
│  ✓ Virtual environment created (takes 10 seconds)              │
│                                                                  │
│  $ venv\Scripts\activate          (Windows)                     │
│  $ source venv/bin/activate       (macOS/Linux)                │
│  ✓ (venv) prefix appears in terminal                            │
│                                                                  │
│  $ uv pip install -e .                                          │
│  ✓ Dependencies installed (takes 1-2 minutes)                  │
│                                                                  │
│  $ python -c "from database import create_db_and_tables; \      │
│    create_db_and_tables()"                                      │
│  ✓ Database table created (almost instant)                      │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Step 3: Start Backend Server

```
┌─────────────────────────────────────────────────────────────────┐
│   TERMINAL 1 - BACKEND RUNNING                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  $ python main.py                                               │
│                                                                  │
│  INFO:     Uvicorn running on http://0.0.0.0:8000              │
│  INFO:     Application startup complete                         │
│  INFO:     Waiting for requests...                              │
│                                                                  │
│  ✅ BACKEND READY - Keep this terminal open!                   │
│                                                                  │
│  To stop: Press Ctrl + C                                        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Step 4: Frontend Setup (In New Terminal)

```
┌─────────────────────────────────────────────────────────────────┐
│   TERMINAL 2 - FRONTEND SETUP                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  $ cd CRUD/frontend                                             │
│  ✓ Now in frontend directory                                    │
│                                                                  │
│  $ npm install                                                  │
│  ✓ Dependencies installed (takes 2-3 minutes)                  │
│                                                                  │
│  added 234 packages                                             │
│  ✓ Ready to run                                                 │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Step 5: Start Frontend Server

```
┌─────────────────────────────────────────────────────────────────┐
│   TERMINAL 2 - FRONTEND RUNNING                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  $ npm run dev                                                  │
│                                                                  │
│  > task-crud-frontend@1.0.0 dev                                │
│  > next dev                                                     │
│                                                                  │
│    ▲ Next.js 14.0.4                                            │
│    - Local:        http://localhost:3000                       │
│    - Environments: .env.local                                  │
│                                                                  │
│  ✓ Ready in 2.5s                                               │
│                                                                  │
│  ✅ FRONTEND READY - Keep this terminal open!                  │
│                                                                  │
│  To stop: Press Ctrl + C                                        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🖥️ Two Terminal Windows - Final State

```
╔═══════════════════════════╗   ╔═══════════════════════════╗
║  TERMINAL 1 - BACKEND     ║   ║  TERMINAL 2 - FRONTEND    ║
╠═══════════════════════════╣   ╠═══════════════════════════╣
║                           ║   ║                           ║
║  (venv)$ python main.py   ║   ║  $ npm run dev            ║
║                           ║   ║                           ║
║  INFO: Uvicorn running    ║   ║  ✓ Ready in 2.5s          ║
║  on http://0.0.0.0:8000   ║   ║  http://localhost:3000    ║
║                           ║   ║                           ║
║  ✅ RUNNING               ║   ║  ✅ RUNNING               ║
║  (Keep open)              ║   ║  (Keep open)              ║
║                           ║   ║                           ║
╚═══════════════════════════╝   ╚═══════════════════════════╝
         🔄 Connected 🔄
```

---

## 🌐 Access Points After Both Are Running

```
┌────────────────────────────────────────────────────────────────┐
│                    YOUR BROWSER                                │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  http://localhost:3000          http://localhost:8000         │
│  ┌────────────────────┐         ┌─────────────────────────┐   │
│  │  FRONTEND UI       │         │  BACKEND API            │   │
│  │  ─────────────────│         │  ─────────────────────┤   │
│  │  • Dashboard      │ ──────► │  • GET /               │   │
│  │  • Task List      │ ──────► │  • POST /api/tasks      │   │
│  │  • Create Button  │ ──────► │  • GET /api/tasks       │   │
│  │  • Filters        │ ──────► │  • PUT /api/tasks/{id}  │   │
│  │  • Edit/Delete    │ ──────► │  • DELETE /api/tasks... │   │
│  │  • Statistics     │ ──────► │  • GET /api/tasks/stats │   │
│  │                   │         │                         │   │
│  │  ✓ Running        │         │  ✓ Running              │   │
│  └────────────────────┘         └─────────────────────────┘   │
│                                                                │
│  http://localhost:8000/docs                                   │
│  ┌──────────────────────────────┐                             │
│  │  Swagger UI - API Docs        │                             │
│  │  (Interactive API testing)    │                             │
│  └──────────────────────────────┘                             │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                     FRONTEND (Browser)                          │
│                    http://localhost:3000                        │
│  ┌───────────────────────────────────────────────────┐         │
│  │  You click "Create Task" button                   │         │
│  │  Form: Title, Description, Status, Priority      │         │
│  └───────────────────────────────────────────────────┘         │
│                            │                                    │
│                            ▼                                    │
│                   HTTP POST Request                             │
│            ─────────────────────────────────►                  │
│                                                                │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                     BACKEND (FastAPI)                           │
│                    http://localhost:8000                        │
│  ┌───────────────────────────────────────────────────┐         │
│  │  POST /api/tasks received                        │         │
│  │  Validates data with Pydantic                    │         │
│  │  Saves to Neon PostgreSQL database               │         │
│  │  Returns created task with ID & timestamp        │         │
│  └───────────────────────────────────────────────────┘         │
│                            │                                    │
│                            ▼                                    │
│                   HTTP Response (JSON)                          │
│            ◄─────────────────────────────────                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
            │
            ▼
┌─────────────────────────────────────────────────────────────────┐
│               FRONTEND (React Component Update)                  │
│  ┌───────────────────────────────────────────────────┐         │
│  │  Response received                                │         │
│  │  Task added to list instantly                    │         │
│  │  "Task created successfully!" toast shown        │         │
│  │  Frontend updates UI                             │         │
│  └───────────────────────────────────────────────────┘         │
└─────────────────────────────────────────────────────────────────┘
            │
            ▼
┌─────────────────────────────────────────────────────────────────┐
│                   NEON POSTGRESQL DATABASE                      │
│  ┌───────────────────────────────────────────────────┐         │
│  │  table_operation table:                          │         │
│  │  ┌──┬─────────┬──────────┬────────┬──────────┐  │         │
│  │  │id│title    │desc      │status  │priority  │  │         │
│  │  ├──┼─────────┼──────────┼────────┼──────────┤  │         │
│  │  │1 │Create..│Finish... │pending │high      │  │         │
│  │  │2 │Learn...│Build... │completed│medium    │  │         │
│  │  │3 │Test... │Verify...│in_prog..│critical  │  │         │
│  │  └──┴─────────┴──────────┴────────┴──────────┘  │         │
│  │  ✓ Data persisted safely                        │         │
│  └───────────────────────────────────────────────────┘         │
└─────────────────────────────────────────────────────────────────┘
```

---

## ⚡ Quick Commands Reference

### Backend Commands

```bash
# Navigate
cd CRUD/backend

# Create environment
python -m venv venv

# Activate environment
venv\Scripts\activate        # Windows
source venv/bin/activate     # macOS/Linux

# Install dependencies
uv pip install -e .

# Initialize database
python -c "from database import create_db_and_tables; create_db_and_tables()"

# Start server
python main.py

# Deactivate
deactivate
```

### Frontend Commands

```bash
# Navigate
cd CRUD/frontend

# Install dependencies
npm install

# Start dev server
npm run dev

# Alternative port
npm run dev -- -p 3001

# Build for production
npm run build

# Start production server
npm start
```

---

## 🔄 Side-by-Side Terminal View

### On Windows (Command Prompt or PowerShell)

```
┌──────────────────────────────────────┬──────────────────────────────────────┐
│ Terminal 1 (Backend)                 │ Terminal 2 (Frontend)                │
├──────────────────────────────────────┼──────────────────────────────────────┤
│ C:\path\to\CRUD\backend>             │ C:\path\to\CRUD\frontend>            │
│ venv\Scripts\activate                │ npm run dev                          │
│ (venv) C:\...\backend>               │                                      │
│ python main.py                       │ > task-crud-frontend@1.0.0 dev      │
│                                      │ > next dev                           │
│ INFO: Uvicorn running on             │                                      │
│ http://0.0.0.0:8000                  │ ▲ Next.js 14.0.4                   │
│ Waiting for requests...              │ - Local: http://localhost:3000       │
│                                      │                                      │
│ ✅ RUNNING ON PORT 8000              │ ✓ Ready in 2.5s                      │
│ Press Ctrl+C to stop                 │ ✅ RUNNING ON PORT 3000              │
│                                      │ Press Ctrl+C to stop                 │
└──────────────────────────────────────┴──────────────────────────────────────┘
```

### On macOS/Linux (Terminal)

```
┌──────────────────────────────────────┬──────────────────────────────────────┐
│ Terminal 1 (Backend)                 │ Terminal 2 (Frontend)                │
├──────────────────────────────────────┼──────────────────────────────────────┤
│ ~/project/CRUD/backend$              │ ~/project/CRUD/frontend$             │
│ source venv/bin/activate             │ npm run dev                          │
│ (venv) ~/project/CRUD/backend$       │                                      │
│ python main.py                       │ > task-crud-frontend@1.0.0 dev      │
│                                      │ > next dev                           │
│ INFO:     Uvicorn running on         │                                      │
│ http://0.0.0.0:8000                  │ ▲ Next.js 14.0.4                   │
│ INFO: Application startup complete   │ - Local: http://localhost:3000       │
│                                      │                                      │
│ ✅ RUNNING ON PORT 8000              │ ✓ Ready in 2.5s                      │
│ Press Ctrl+C to stop                 │ ✅ RUNNING ON PORT 3000              │
│                                      │ Press Ctrl+C to stop                 │
└──────────────────────────────────────┴──────────────────────────────────────┘
```

---

## ✅ Verification Checklist

After both servers are running, verify:

```
Backend Checks:
├─ [ ] Terminal 1 shows "Uvicorn running on http://0.0.0.0:8000"
├─ [ ] Browser: http://localhost:8000 returns {"status":"ok",...}
├─ [ ] Browser: http://localhost:8000/docs opens Swagger UI
└─ [ ] No errors in Terminal 1

Frontend Checks:
├─ [ ] Terminal 2 shows "Ready in X.Xs"
├─ [ ] Browser: http://localhost:3000 loads Task Management page
├─ [ ] Dashboard displays without errors
└─ [ ] No errors in Terminal 2

Integration Checks:
├─ [ ] Can see statistics on dashboard
├─ [ ] Create task button works
├─ [ ] Form opens when clicking "New Task"
├─ [ ] Can fill and submit form
├─ [ ] Task appears in list immediately
├─ [ ] Backend terminal shows POST request
├─ [ ] No errors in browser console (F12)
└─ [ ] Data persists in Neon database
```

---

## 🎥 Visual Interaction Flow

```
USER ACTION              FRONTEND           BACKEND            DATABASE
───────────────────────────────────────────────────────────────────────

Click "New Task"    ──┐
                      ├─► Show Modal Form
                      │
Fill Form             │
                      │
Click "Create"    ────┤
                      ├─► HTTP POST Request ──┐
                      │   (JSON Data)         │
                      │                       ├─► Validate
                      │                       │
                      │                       ├─► Save to DB
                      │                       │
                      ├─ HTTP 200 Response ◄──┤
                      │   (Task with ID)      │
                      │                       │
Update Task List  ◄───┤
Show Toast            │
Update Stats          │
                      │
                      └─► Task visible ──────────────┐
                          in UI                      │
                                            Task stored
                                            in Neon PG
```

---

## 🚀 Troubleshooting Visual Guide

### Backend won't start?

```
Problem: Port 8000 already in use
├─ Solution 1: Edit .env
│  ├─ Change API_PORT=8001
│  └─ Restart python main.py
├─ Solution 2: Kill process
│  ├─ Find process on port 8000
│  └─ Kill it and try again
└─ Solution 3: Use different machine/port

Problem: Module not found
├─ Check: Are you in backend directory? cd CRUD/backend
├─ Check: Is venv activated? (should see (venv) prefix)
├─ Solution: Reinstall
│  ├─ pip install -e .
│  └─ python main.py

Problem: Database connection error
├─ Check: DATABASE_URL in .env
├─ Check: Internet connection
├─ Solution: Test connection
│  ├─ psql 'your-connection-string'
│  └─ Verify it works
```

### Frontend won't start?

```
Problem: Port 3000 already in use
├─ Solution 1: Kill process on port 3000
├─ Solution 2: Use different port
│  └─ npm run dev -- -p 3001
└─ Solution 3: Change in next.config.ts

Problem: npm: command not found
├─ Check: Is Node.js installed?
├─ Solution: Install Node.js
│  └─ https://nodejs.org/
└─ Restart terminal and try again

Problem: Cannot connect to API
├─ Check: NEXT_PUBLIC_API_URL in .env.local
├─ Check: Backend running on http://localhost:8000
├─ Check: Browser console (F12) for CORS errors
└─ Solution: Restart frontend
   └─ npm run dev
```

---

## 📱 Ports Summary

```
Your Application Uses:

PORT 8000 (Backend)
├─ FastAPI Server
├─ REST API Endpoints
├─ Swagger UI: http://localhost:8000/docs
└─ Connection required from Frontend

PORT 3000 (Frontend)
├─ Next.js Dev Server
├─ React App
├─ User Interface
└─ Connects to Backend on port 8000

Neon Cloud (Database)
├─ Hosted in cloud
├─ PostgreSQL database
└─ Connected via DATABASE_URL in .env
```

---

## 🎯 Complete Quick Start Chart

```
┌─────────────────────────────────────────────────────────────┐
│                   COMPLETE QUICK START                      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Step 1: Open Terminal 1 (Backend)                         │
│  ├─ cd CRUD/backend                                        │
│  ├─ python -m venv venv                                    │
│  ├─ venv\Scripts\activate  (or source venv/bin/activate)   │
│  ├─ uv pip install -e .                                    │
│  ├─ python -c "from database import ..."                   │
│  └─ python main.py                 ✅ RUNNING ON 8000     │
│                                                             │
│  Step 2: Open Terminal 2 (Frontend)                        │
│  ├─ cd CRUD/frontend                                       │
│  ├─ npm install                                            │
│  └─ npm run dev                    ✅ RUNNING ON 3000     │
│                                                             │
│  Step 3: Open Browser                                      │
│  ├─ http://localhost:3000          (Frontend UI)          │
│  ├─ http://localhost:8000/docs     (API Docs)             │
│  └─ Create tasks and test!         ✅ WORKING            │
│                                                             │
│  ⏱️  Total time: ~5-10 minutes                              │
│  ✨ Both servers now running and connected!               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 💡 Pro Tips

```
TIP 1: Use VS Code
├─ Open CRUD folder in VS Code
├─ Use terminal splits (Ctrl + \)
├─ Run both in same window!
└─ Much easier to manage

TIP 2: Monitor Both Terminals
├─ Backend terminal shows API requests
├─ Frontend terminal shows build updates
└─ Easy to spot errors

TIP 3: Keep Both Open
├─ Always keep both terminals running
├─ Development is instant (hot reload)
├─ Changes visible immediately
└─ No restart needed (usually)

TIP 4: Use Makefiles
├─ Backend: make run
├─ Easier than typing python main.py
└─ But still need venv activated first

TIP 5: Check Logs
├─ Backend logs all requests
├─ Browser console (F12) shows frontend errors
├─ Easy debugging!
└─ Always check both when issues occur
```

---

This visual guide should help you understand the setup and run your application smoothly! 🎉
