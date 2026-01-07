# Task CRUD Application - Testing & Deployment Guide

## Testing Overview

This guide provides step-by-step instructions to test the complete CRUD application with your Neon database.

## Pre-Testing Checklist

- [ ] Backend `.env` file has DATABASE_URL configured with Neon connection
- [ ] Frontend `.env.local` has NEXT_PUBLIC_API_URL set to `http://localhost:8000`
- [ ] Python 3.9+ installed
- [ ] Node.js 18+ installed
- [ ] Network connection to Neon cloud database

## Step 1: Backend Setup & Testing

### 1.1 Install Backend Dependencies

```bash
cd CRUD/backend

# Using UV (recommended)
uv pip install -e .

# Or using pip
pip install -e .
```

### 1.2 Initialize Database

```bash
# Create task_operation table
python -c "from database import create_db_and_tables; create_db_and_tables()"
```

You should see:
```
INFO:__main__:Database tables created successfully
```

### 1.3 Start Backend Server

```bash
# Option 1: Using Makefile
make run

# Option 2: Using Python
python main.py

# Option 3: Using uvicorn directly
uvicorn main:app --reload
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### 1.4 Test API Endpoints

#### Health Check
```bash
curl http://localhost:8000/
```

Expected response:
```json
{
  "status": "ok",
  "message": "Task CRUD API is running"
}
```

#### Create a Task
```bash
curl -X POST "http://localhost:8000/api/tasks" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Task",
    "description": "This is a test task",
    "status": "pending",
    "priority": "high"
  }'
```

Expected response:
```json
{
  "title": "Test Task",
  "description": "This is a test task",
  "status": "pending",
  "priority": "high",
  "id": 1,
  "created_at": "2024-01-07T10:00:00",
  "updated_at": "2024-01-07T10:00:00"
}
```

#### Get All Tasks
```bash
curl http://localhost:8000/api/tasks
```

Expected response:
```json
[
  {
    "title": "Test Task",
    "description": "This is a test task",
    "status": "pending",
    "priority": "high",
    "id": 1,
    "created_at": "2024-01-07T10:00:00",
    "updated_at": "2024-01-07T10:00:00"
  }
]
```

#### Filter Tasks by Status
```bash
curl "http://localhost:8000/api/tasks?status=pending"
```

#### Filter Tasks by Priority
```bash
curl "http://localhost:8000/api/tasks?priority=high"
```

#### Get Specific Task
```bash
curl http://localhost:8000/api/tasks/1
```

#### Update a Task
```bash
curl -X PUT "http://localhost:8000/api/tasks/1" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "in_progress"
  }'
```

#### Get Statistics
```bash
curl http://localhost:8000/api/tasks/stats/summary
```

Expected response:
```json
{
  "total_tasks": 1,
  "by_status": {
    "in_progress": 1
  },
  "by_priority": {
    "high": 1
  }
}
```

#### Delete a Task
```bash
curl -X DELETE "http://localhost:8000/api/tasks/1"
```

Expected response:
```json
{
  "message": "Task 1 deleted successfully"
}
```

### 1.5 Test Using Swagger UI

1. Open `http://localhost:8000/docs` in your browser
2. You'll see the interactive Swagger UI for all endpoints
3. Click on any endpoint to expand it
4. Click "Try it out" to test the endpoint
5. Fill in the required parameters/body
6. Click "Execute" to see the response

## Step 2: Database Verification

### 2.1 Verify Table Creation

Connect to your Neon database:

```bash
psql 'postgresql://neondb_owner:npg_XqKZkusj21og@ep-cold-meadow-a4wvm3h7-pooler.us-east-1.aws.neon.tech/testing-db?sslmode=require&channel_binding=require'
```

Then run:

```sql
-- List all tables
\dt

-- Describe task_operation table
\d task_operation

-- Query all tasks
SELECT * FROM task_operation;

-- Show table structure
SELECT column_name, data_type, is_nullable FROM information_schema.columns WHERE table_name = 'task_operation';
```

### 2.2 Verify Data Persistence

1. Create a task via API or Swagger UI
2. Connect to Neon database
3. Run: `SELECT * FROM task_operation;`
4. Verify the task data is present in the database

## Step 3: Frontend Setup & Testing

### 3.1 Install Frontend Dependencies

```bash
cd CRUD/frontend
npm install
```

### 3.2 Start Frontend Server

```bash
npm run dev
```

You should see:
```
> ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### 3.3 Access the Frontend

Open `http://localhost:3000` in your browser

You should see:
- Task Management dashboard
- Statistics cards showing:
  - Total Tasks
  - Pending
  - In Progress
  - Completed
- Filter controls (Status and Priority)
- "New Task" button
- List of tasks (empty if first time)

## Step 4: Full CRUD Testing in Frontend

### 4.1 Create a Task

1. Click "New Task" button
2. Fill in:
   - Title: "Learn Next.js"
   - Description: "Build amazing web applications"
   - Status: "in_progress"
   - Priority: "high"
3. Click "Create" button
4. See success toast notification
5. Task appears in the list

### 4.2 Verify Task in Database

1. Connect to Neon: `psql 'postgresql://...'`
2. Run: `SELECT * FROM task_operation;`
3. Verify the task is in the database

### 4.3 Read Tasks

1. Tasks automatically display in the grid
2. See task cards with:
   - Title
   - Description
   - Status badge
   - Priority badge
   - Created/Updated dates
   - Edit and Delete buttons

### 4.4 Filter Tasks

1. Select "In Progress" from Status filter
2. See only in_progress tasks
3. Select "High" from Priority filter
4. See only high priority tasks
5. Clear filters to see all tasks

### 4.5 Update a Task

1. Click edit icon on any task card
2. Update the form:
   - Change status to "completed"
   - Change priority to "low"
3. Click "Update" button
4. See success toast notification
5. Task updates in the list

### 4.6 Delete a Task

1. Click delete icon on any task card
2. Confirm deletion in dialog
3. See success toast notification
4. Task disappears from list

### 4.7 Check Statistics

1. As you create/update tasks, statistics update automatically
2. See counts by status and priority in the stat cards

## Step 5: End-to-End Testing Checklist

- [ ] Backend server starts without errors
- [ ] Database table created (task_operation)
- [ ] API health check works
- [ ] Create task via API works
- [ ] Create task persists to Neon database
- [ ] Get all tasks returns created task
- [ ] Filter tasks by status works
- [ ] Filter tasks by priority works
- [ ] Get specific task works
- [ ] Update task works
- [ ] Updated task reflects in database
- [ ] Delete task works
- [ ] Deleted task removed from database
- [ ] Statistics endpoint works
- [ ] Frontend loads without errors
- [ ] Frontend connects to backend
- [ ] Create task via frontend works
- [ ] Frontend task persists to database
- [ ] Read tasks in frontend works
- [ ] Filter tasks in frontend works
- [ ] Update task via frontend works
- [ ] Delete task via frontend works
- [ ] Statistics display correctly in frontend
- [ ] All toast notifications appear correctly
- [ ] No console errors in browser
- [ ] No server errors in terminal

## Performance Testing

### Load Testing

Create multiple tasks to test performance:

```bash
# Create 100 tasks
for i in {1..100}; do
  curl -X POST "http://localhost:8000/api/tasks" \
    -H "Content-Type: application/json" \
    -d "{
      \"title\": \"Task $i\",
      \"description\": \"This is task number $i\",
      \"status\": \"pending\",
      \"priority\": \"medium\"
    }"
done
```

Then:
1. Fetch all tasks - should load quickly
2. Filter by status - should be fast
3. Load frontend - should display all tasks
4. Check browser performance - no lag

## Troubleshooting

### Backend Issues

**Error: "could not connect to database"**
- Check DATABASE_URL in `.env` is correct
- Verify network connection to Neon
- Check SSL mode settings
- Try connecting with psql directly

**Error: "table already exists"**
- This is normal if running initialization twice
- Just ignore the warning

**Error: "port 8000 already in use"**
- Change API_PORT in `.env`
- Or kill the process using port 8000

### Frontend Issues

**Error: "Failed to fetch tasks"**
- Ensure backend is running on `http://localhost:8000`
- Check NEXT_PUBLIC_API_URL in `.env.local`
- Check browser console for error details
- Check backend CORS settings

**Error: "port 3000 already in use"**
- Run on different port: `npm run dev -- -p 3001`
- Or kill the process using port 3000

**Tasks not showing in frontend**
- Check browser console for errors
- Verify API connection in Network tab
- Ensure backend is responding with data

### Database Issues

**Can't connect to Neon**
- Test connection with psql directly
- Check connection string format
- Verify you have internet connection
- Check firewall settings

**Data not persisting**
- Verify table exists in database
- Check write permissions
- Verify API response includes data

## Deployment

### Backend Deployment Options

1. **Heroku**
   - Connect GitHub repository
   - Set environment variables
   - Deploy

2. **Railway**
   - Connect GitHub repository
   - Set DATABASE_URL
   - Deploy

3. **Render**
   - Create Web Service
   - Connect GitHub
   - Set environment variables
   - Deploy

4. **Docker**
   ```bash
   docker build -t task-crud-api .
   docker run -p 8000:8000 -e DATABASE_URL="..." task-crud-api
   ```

### Frontend Deployment Options

1. **Vercel** (Recommended for Next.js)
   - Connect GitHub repository
   - Set NEXT_PUBLIC_API_URL
   - Deploy automatically

2. **Netlify**
   - Connect GitHub repository
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Deploy

3. **GitHub Pages**
   - Export as static
   - Push to gh-pages branch

## Performance Optimization

### Backend Optimization
- [ ] Enable database query caching
- [ ] Add indexes for frequently filtered columns
- [ ] Implement pagination properly
- [ ] Use connection pooling

### Frontend Optimization
- [ ] Enable Next.js image optimization
- [ ] Implement code splitting
- [ ] Use React.memo for task cards
- [ ] Enable gzip compression

## Security Testing

- [ ] Test SQL injection prevention (ORM handles it)
- [ ] Test XSS prevention (React escapes by default)
- [ ] Test CORS configuration
- [ ] Verify environment variables not exposed
- [ ] Test API rate limiting (if needed)

## Next Steps

After successful testing:

1. Add user authentication
2. Implement role-based access control
3. Add task categories/tags
4. Implement due dates and reminders
5. Add task comments/notes
6. Implement task dependencies
7. Add export functionality (CSV, PDF)
8. Implement notifications
9. Add dark mode
10. Add mobile app version

## Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review the README files in backend/ and frontend/ directories
3. Check API documentation at `http://localhost:8000/docs`
4. Check browser console for errors
5. Check backend logs in terminal

## Success Criteria

Your application is working correctly when:

✅ Backend API is running and accessible
✅ Frontend is running and accessible
✅ Can create tasks through both API and frontend
✅ Can read all tasks through API and frontend
✅ Can update tasks through both API and frontend
✅ Can delete tasks through both API and frontend
✅ All data persists in Neon PostgreSQL database
✅ Filtering works correctly by status and priority
✅ Statistics display correctly
✅ No errors in console or terminal logs
✅ UI is responsive and loads quickly

Congratulations! Your full-stack CRUD application is ready for use and deployment!
