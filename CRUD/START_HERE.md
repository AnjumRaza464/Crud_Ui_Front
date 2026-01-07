# 🚀 START HERE - How to Run Backend & Frontend Separately

This file helps you understand and run your CRUD application with **Backend and Frontend in separate terminals**.

---

## 📋 Quick Navigation

Choose the guide that matches your needs:

### 1. **🏃 I Want To Start NOW** (5 minutes)
   → Read: **`QUICK_START.md`**
   - Fastest setup possible
   - Automated setup scripts included
   - Just run and go!

### 2. **📖 I Want Step-by-Step Instructions**
   → Read: **`RUN_SEPARATELY.md`**
   - Detailed terminal commands
   - Common issues & fixes
   - Complete walkthrough

### 3. **🎨 I'm a Visual Learner**
   → Read: **`VISUAL_SETUP_GUIDE.md`**
   - ASCII diagrams
   - Visual workflow
   - Easy to understand

### 4. **⚡ I Want a Quick Reference**
   → Read: **`CHEAT_SHEET.txt`**
   - All commands in one file
   - Quick lookup
   - Essential info only

### 5. **🧪 I Want to Test Everything**
   → Read: **`TESTING_GUIDE.md`**
   - How to test API
   - Frontend testing
   - Database verification

---

## 🎯 The Simplest Approach

### If You're on Windows:
```bash
cd CRUD
setup.bat
```

### If You're on macOS/Linux:
```bash
cd CRUD
bash setup.sh
```

Both do everything automatically!

---

## 🔧 The Manual Approach (Also Simple)

### **Terminal 1 - Backend**
```bash
cd CRUD/backend
python -m venv venv
venv\Scripts\activate              # Windows
source venv/bin/activate           # macOS/Linux
uv pip install -e .
python -c "from database import create_db_and_tables; create_db_and_tables()"
python main.py
```

**✅ Wait for: "Uvicorn running on http://0.0.0.0:8000"**

---

### **Terminal 2 - Frontend** (Open a new terminal)
```bash
cd CRUD/frontend
npm install
npm run dev
```

**✅ Wait for: "Ready in X.Xs" + "http://localhost:3000"**

---

## 🌐 Now Access Your App

| What | URL |
|------|-----|
| **Frontend UI** | http://localhost:3000 |
| **Backend API** | http://localhost:8000 |
| **API Docs** | http://localhost:8000/docs |

---

## 📚 Documentation Files Overview

```
CRUD/
├── START_HERE.md               ← You are here!
├── QUICK_START.md              ← Fast setup (5 min)
├── RUN_SEPARATELY.md           ← Detailed instructions
├── VISUAL_SETUP_GUIDE.md       ← Visual/ASCII diagrams
├── CHEAT_SHEET.txt             ← Quick reference
├── TESTING_GUIDE.md            ← How to test
├── README.md                   ← Complete guide
└── PROJECT_SUMMARY.md          ← Project overview
```

---

## ✨ Key Points to Remember

1. **Two Terminals Are Required**
   - Terminal 1 for Backend (stays open)
   - Terminal 2 for Frontend (stays open)
   - Both must be running simultaneously

2. **Backend First**
   - Always start backend first
   - Frontend connects to it
   - Wait for port 8000 message

3. **Frontend Second**
   - Start frontend in new terminal
   - After backend is ready
   - Wait for port 3000 message

4. **Hot Reload Enabled**
   - Edit code and save
   - Changes appear instantly
   - No need to restart servers

5. **Database Already Configured**
   - Neon connection in `.env`
   - No setup needed
   - Just run and it works

---

## 🎯 Typical Workflow

```
1. First Time Setup (takes 5-10 minutes)
   ├─ Terminal 1: Create venv, install packages, start backend
   ├─ Terminal 2: Install npm packages, start frontend
   └─ Open browser, verify it works

2. Daily Development (takes <30 seconds)
   ├─ Terminal 1: python main.py
   ├─ Terminal 2: npm run dev
   └─ Open http://localhost:3000

3. While Developing
   ├─ Edit backend files → auto-reload
   ├─ Edit frontend files → auto-reload
   └─ See changes instantly in browser

4. Stop Servers
   ├─ Terminal 1: Ctrl+C
   ├─ Terminal 2: Ctrl+C
   └─ Type: deactivate (in Terminal 1)
```

---

## 🚨 Most Common Issues

### Issue 1: "Port 8000 already in use"
```bash
# Edit CRUD/backend/.env
API_PORT=8001

# Then restart backend
```

### Issue 2: "Port 3000 already in use"
```bash
# Run on different port
npm run dev -- -p 3001
```

### Issue 3: "Cannot connect to API"
- Check backend is running on port 8000
- Check frontend `.env.local` has: NEXT_PUBLIC_API_URL=http://localhost:8000
- Restart frontend

### Issue 4: "Module not found" (backend)
```bash
cd CRUD/backend
pip install -e .
```

### Issue 5: "npm: command not found"
- Install Node.js from https://nodejs.org/
- Restart terminal

---

## ✅ Verification Checklist

After both are running:

- [ ] Backend terminal shows "Uvicorn running on http://0.0.0.0:8000"
- [ ] Frontend terminal shows "Ready in X.Xs"
- [ ] Browser http://localhost:3000 loads dashboard
- [ ] Can see statistics cards on dashboard
- [ ] "New Task" button is clickable
- [ ] No red errors in browser console (F12)
- [ ] No red errors in backend terminal
- [ ] Can create a task successfully
- [ ] Task appears in list immediately
- [ ] Data shows in Neon database

If all above are ✅, you're ready to develop!

---

## 📖 Which Guide Should I Read?

### I'm in a hurry
→ **CHEAT_SHEET.txt** (2 minutes)

### I want to understand the full process
→ **RUN_SEPARATELY.md** (10 minutes)

### I prefer visual explanations
→ **VISUAL_SETUP_GUIDE.md** (10 minutes)

### I want step-by-step setup
→ **QUICK_START.md** (5 minutes)

### I want to test everything after setup
→ **TESTING_GUIDE.md** (20 minutes)

### I need complete project information
→ **README.md** (full guide)
→ **PROJECT_SUMMARY.md** (overview)

---

## 🎬 Video Timeline (If You Understand Better Visually)

1. **0:00-1:00** - Navigate to backend folder, create venv
2. **1:00-2:00** - Activate venv, install packages
3. **2:00-2:30** - Initialize database
4. **2:30-3:00** - Start backend server
5. **3:00-3:30** - Open Terminal 2, navigate to frontend
6. **3:30-5:00** - npm install (takes 2 minutes)
7. **5:00-5:30** - npm run dev
8. **5:30-6:00** - Open browser, test application
9. **6:00-10:00** - Create tasks, test all features

Total: **~10 minutes first time**

---

## 💡 Pro Tips

```
TIP 1: Use VSCode with Terminal Splits
  • Open CRUD in VSCode
  • Ctrl + ` to open terminal
  • Ctrl + \ to split terminal horizontally
  • Now you see both outputs side-by-side!

TIP 2: Keep a Browser Tab for Each
  • Tab 1: http://localhost:3000 (Frontend)
  • Tab 2: http://localhost:8000/docs (API Docs)
  • Switch easily between them

TIP 3: Monitor Terminal Output
  • Backend shows all API requests
  • Frontend shows build updates
  • Easy to spot errors

TIP 4: Use Browser DevTools
  • F12 to open DevTools
  • Console tab for errors
  • Network tab to see API calls
  • Inspect elements in Elements tab

TIP 5: Check Both on Errors
  • Error in UI? Check browser console (F12)
  • API not working? Check backend terminal
  • Database error? Check both terminals
  • Always check both for complete picture
```

---

## 🔄 Common Commands Quick List

```bash
# Backend
cd CRUD/backend
python -m venv venv                      # Create environment
venv\Scripts\activate                    # Activate (Windows)
source venv/bin/activate                 # Activate (Mac/Linux)
uv pip install -e .                      # Install packages
python main.py                           # Start server
deactivate                               # Exit venv

# Frontend
cd CRUD/frontend
npm install                              # Install packages
npm run dev                              # Start server
npm run dev -- -p 3001                   # Different port
npm run build                            # Production build
npm start                                # Run production

# Database
psql 'postgresql://...'                  # Connect to database
SELECT * FROM task_operation;            # View tasks

# Stop servers
Ctrl + C                                 # Stop current server
```

---

## 📞 Need More Help?

### Specific Topic → Specific Guide

| If You Need... | Read |
|---|---|
| Fastest setup | QUICK_START.md |
| Detailed steps | RUN_SEPARATELY.md |
| Visual guide | VISUAL_SETUP_GUIDE.md |
| Quick reference | CHEAT_SHEET.txt |
| Testing info | TESTING_GUIDE.md |
| Complete info | README.md |
| Project overview | PROJECT_SUMMARY.md |
| Code details | backend/README.md, frontend/README.md |

---

## 🎉 Next Steps

1. **Choose a guide above** based on your learning style
2. **Follow the steps** in that guide
3. **Run your application** (automatic or manual)
4. **Test a task creation** to verify it works
5. **Start developing** and enjoy hot reload!

---

## 🌟 You're All Set!

Everything is already configured:
- ✅ Database URL in `.env`
- ✅ Frontend API URL in `.env.local`
- ✅ All dependencies listed
- ✅ Code ready to run

**Just follow any guide above and you'll be up and running in minutes!**

---

## 📍 File Locations for Quick Reference

```
CRUD/
├── backend/
│   ├── .env              (Database URL configured)
│   ├── main.py           (API code)
│   └── models.py         (Database models)
├── frontend/
│   ├── .env.local        (API URL configured)
│   ├── app/page.tsx      (Dashboard)
│   └── lib/api.ts        (API client)
└── Documentation/
    ├── START_HERE.md     (This file)
    ├── QUICK_START.md    (5-min setup)
    ├── RUN_SEPARATELY.md (Detailed)
    ├── VISUAL_SETUP_GUIDE.md (Diagrams)
    ├── CHEAT_SHEET.txt   (Quick ref)
    ├── TESTING_GUIDE.md  (Testing)
    ├── README.md         (Complete)
    └── PROJECT_SUMMARY.md (Overview)
```

---

**Pick a guide and get started! 🚀**

Happy coding!
