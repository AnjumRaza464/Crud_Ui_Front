# Quick Start Guide - Task CRUD Application

Get your full-stack application running in 5 minutes!

## Prerequisites

- Python 3.9+
- Node.js 18+
- Your Neon database URL (already configured)

## Option 1: Automated Setup (Recommended)

### On Windows:
```bash
cd CRUD
setup.bat
```

### On macOS/Linux:
```bash
cd CRUD
bash setup.sh
```

This will:
1. ✅ Check Python and Node.js installations
2. ✅ Install backend dependencies
3. ✅ Initialize database tables
4. ✅ Install frontend dependencies
5. ✅ Display next steps

## Option 2: Manual Setup

### Terminal 1: Start Backend

```bash
cd CRUD/backend

# Install dependencies
uv pip install -e .
# or: pip install -e .

# Initialize database
python -c "from database import create_db_and_tables; create_db_and_tables()"

# Start server
python main.py
```

You should see: `Uvicorn running on http://0.0.0.0:8000`

### Terminal 2: Start Frontend

```bash
cd CRUD/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

You should see: `ready - started server on 0.0.0.0:3000`

## Access Your Application

Once both servers are running:

- **Frontend**: http://localhost:3000 - Beautiful task management UI
- **Backend API**: http://localhost:8000 - REST API
- **API Documentation**: http://localhost:8000/docs - Interactive Swagger UI

## Quick Test

### Create a Task via Frontend
1. Go to http://localhost:3000
2. Click "New Task" button
3. Fill in the form:
   - Title: "My First Task"
   - Description: "Testing the CRUD app"
   - Status: "pending"
   - Priority: "high"
4. Click "Create"
5. ✅ Task appears in the list
6. ✅ Data saved to Neon database

### Create a Task via API
```bash
curl -X POST "http://localhost:8000/api/tasks" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "API Task",
    "description": "Created via API",
    "status": "in_progress",
    "priority": "medium"
  }'
```

### Get All Tasks
```bash
curl "http://localhost:8000/api/tasks"
```

### Update a Task
```bash
curl -X PUT "http://localhost:8000/api/tasks/1" \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'
```

### Delete a Task
```bash
curl -X DELETE "http://localhost:8000/api/tasks/1"
```

## Project Structure

```
CRUD/
├── backend/              # FastAPI + SQLModel
│   ├── main.py          # API endpoints
│   ├── models.py        # Database models
│   ├── database.py      # Database connection
│   ├── config.py        # Configuration
│   ├── .env             # Database URL (configured)
│   └── Makefile         # Development commands
│
├── frontend/             # Next.js + React
│   ├── app/
│   │   ├── page.tsx     # Main dashboard
│   │   ├── layout.tsx   # Root layout
│   │   └── globals.css  # Styles
│   ├── components/
│   │   ├── Button.tsx   # Reusable button
│   │   ├── TaskCard.tsx # Task display
│   │   └── TaskForm.tsx # Create/edit form
│   └── lib/api.ts       # API client
│
├── README.md            # Full documentation
├── TESTING_GUIDE.md     # Detailed testing guide
└── QUICK_START.md       # This file
```

## Features

### Frontend Features
✅ Beautiful, responsive UI
✅ Create tasks with form validation
✅ List all tasks with status and priority
✅ Filter by status and priority
✅ Edit tasks inline
✅ Delete tasks with confirmation
✅ Real-time statistics dashboard
✅ Toast notifications
✅ Mobile-friendly design

### Backend Features
✅ RESTful API with full CRUD
✅ SQLModel ORM with type hints
✅ Neon PostgreSQL integration
✅ Input validation with Pydantic
✅ Comprehensive error handling
✅ Logging for debugging
✅ CORS support for frontend
✅ Statistics endpoint
✅ Task filtering by status/priority

### Database Features
✅ task_operation table with:
  - id (Primary Key)
  - title (Required)
  - description (Optional)
  - status (pending/in_progress/completed/cancelled)
  - priority (low/medium/high/critical)
  - created_at (Timestamp)
  - updated_at (Timestamp)

## Common Commands

### Backend Commands
```bash
cd backend

# Install dependencies
make install

# Format code
make format

# Run linting
make lint

# Run type checking
make type-check

# Run tests
make test

# Run the server
make run

# Initialize database
make db-init
```

### Frontend Commands
```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Format code
npm run format
```

## Environment Configuration

### Backend (.env)
Already configured with your Neon database URL:
```
DATABASE_URL=postgresql://neondb_owner:...
API_HOST=0.0.0.0
API_PORT=8000
CORS_ORIGINS=["http://localhost:3000", "http://localhost:8000"]
```

### Frontend (.env.local)
Already configured:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Database Connection

Your Neon database is already connected. To verify:

```bash
psql 'postgresql://neondb_owner:npg_XqKZkusj21og@ep-cold-meadow-a4wvm3h7-pooler.us-east-1.aws.neon.tech/testing-db?sslmode=require&channel_binding=require'

# Then run:
\dt                    # List tables
SELECT * FROM task_operation;  # View tasks
```

## Troubleshooting

### Backend won't start
```bash
# Check if port 8000 is in use
netstat -ano | findstr :8000  # Windows
lsof -i :8000                 # Mac/Linux

# Try different port
# Edit backend/.env and change API_PORT=8001
```

### Frontend won't start
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

### Database connection fails
- Verify NEON connection string in `.env`
- Check internet connection
- Test with: `psql 'your-connection-string'`

### No data showing in frontend
- Ensure backend is running on `http://localhost:8000`
- Check browser console (F12) for errors
- Check backend console for errors

## Next Steps

1. ✅ Run the application
2. ✅ Test all CRUD operations
3. ✅ Create multiple tasks
4. ✅ Test filtering
5. 🚀 Deploy to production
6. 📊 Add more features (authentication, etc.)

## Need Help?

Refer to these documents:
- `README.md` - Complete documentation
- `TESTING_GUIDE.md` - Detailed testing procedures
- `backend/README.md` - Backend-specific docs
- `frontend/README.md` - Frontend-specific docs

## API Documentation

Visit http://localhost:8000/docs while server is running for interactive Swagger UI documentation.

## Production Deployment

### Backend
```bash
cd backend
python -m pip install -r requirements.txt
python -m gunicorn main:app
```

### Frontend
```bash
cd frontend
npm run build
npm start
```

Or deploy to:
- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Heroku, Railway, Render, AWS, Google Cloud

## Success Checklist

- [ ] Backend server starts without errors
- [ ] Frontend loads at http://localhost:3000
- [ ] Can create tasks
- [ ] Can see tasks in list
- [ ] Can edit tasks
- [ ] Can delete tasks
- [ ] Statistics update correctly
- [ ] Can filter by status and priority
- [ ] Data persists in database
- [ ] No console errors

If all items are checked ✅, your application is ready!

## Support

For detailed information, see:
- Full documentation: `CRUD/README.md`
- Testing guide: `CRUD/TESTING_GUIDE.md`
- Backend docs: `CRUD/backend/README.md`
- Frontend docs: `CRUD/frontend/README.md`

Happy coding! 🚀
