# Task CRUD Application

A complete, production-ready task management application built with:
- **Backend**: FastAPI + SQLModel + Neon PostgreSQL
- **Frontend**: Next.js 14 + React 18 + Tailwind CSS
- **Database**: PostgreSQL on Neon Cloud

## Project Overview

This is a full-stack CRUD application for managing tasks with the following features:

### Backend Features
- FastAPI REST API with full CRUD operations
- SQLModel ORM for database operations
- Neon PostgreSQL database integration
- Comprehensive logging and error handling
- Type hints and validation with Pydantic
- CORS support for frontend integration
- Task filtering and statistics endpoints

### Frontend Features
- Modern, responsive UI with Tailwind CSS
- Real-time task management
- Task filtering by status and priority
- Dashboard with statistics
- Beautiful form modal with validation
- Toast notifications
- Mobile-first responsive design

## Project Structure

```
CRUD/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── config.py               # Configuration
│   ├── database.py             # Database connection
│   ├── models.py               # SQLModel definitions
│   ├── pyproject.toml          # Dependencies
│   ├── .env                    # Environment variables
│   ├── .env.example            # Example environment
│   ├── .gitignore              # Git ignore rules
│   ├── Makefile                # Development commands
│   └── README.md               # Backend documentation
│
└── frontend/
    ├── app/
    │   ├── page.tsx            # Main dashboard
    │   ├── layout.tsx          # Root layout
    │   └── globals.css         # Global styles
    ├── components/
    │   ├── Button.tsx          # Button component
    │   ├── TaskCard.tsx        # Task card component
    │   └── TaskForm.tsx        # Task form modal
    ├── lib/
    │   └── api.ts              # API client
    ├── package.json            # Dependencies
    ├── tsconfig.json           # TypeScript config
    ├── tailwind.config.ts      # Tailwind config
    ├── .env.local              # Environment variables
    ├── .gitignore              # Git ignore rules
    └── README.md               # Frontend documentation
```

## Quick Start

### Prerequisites

1. **Node.js 18+** - For frontend
2. **Python 3.9+** - For backend
3. **UV** - For Python package management (optional, can use pip)
4. **Neon Database** - PostgreSQL connection string

### Database Connection

Get your connection string from Neon:
```
postgresql://neondb_owner:npg_XqKZkusj21og@ep-cold-meadow-a4wvm3h7-pooler.us-east-1.aws.neon.tech/testing-db?sslmode=require&channel_binding=require
```

## Backend Setup

### 1. Navigate to Backend Directory

```bash
cd CRUD/backend
```

### 2. Create and Activate Virtual Environment

```bash
# Using venv
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Or using UV
uv venv
```

### 3. Install Dependencies

```bash
# Using UV
uv pip install -e .

# Or using pip
pip install -e .
```

### 4. Configure Environment

The `.env` file is already configured with your Neon database URL:

```env
DATABASE_URL=postgresql://neondb_owner:npg_XqKZkusj21og@ep-cold-meadow-a4wvm3h7-pooler.us-east-1.aws.neon.tech/testing-db?sslmode=require&channel_binding=require
API_HOST=0.0.0.0
API_PORT=8000
API_RELOAD=true
LOG_LEVEL=info
CORS_ORIGINS=["http://localhost:3000", "http://localhost:8000"]
```

### 5. Initialize Database

Create the `task_operation` table:

```bash
make db-init
# Or manually:
python -c "from database import create_db_and_tables; create_db_and_tables()"
```

### 6. Run FastAPI Server

```bash
make run
# Or:
python main.py
# Or:
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`

Access the interactive API documentation at `http://localhost:8000/docs`

## Frontend Setup

### 1. Navigate to Frontend Directory

```bash
cd CRUD/frontend
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Configure Environment

The `.env.local` file is already configured:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Update if your backend is on a different URL.

### 4. Run Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

### Health Check
- `GET /` - Health check

### Tasks CRUD
- `POST /api/tasks` - Create a new task
- `GET /api/tasks` - Get all tasks (with optional filtering)
- `GET /api/tasks/{task_id}` - Get a specific task
- `PUT /api/tasks/{task_id}` - Update a task
- `DELETE /api/tasks/{task_id}` - Delete a task

### Statistics
- `GET /api/tasks/stats/summary` - Get task statistics

## Query Parameters

### Get All Tasks
- `skip` (int, default: 0) - Number of records to skip
- `limit` (int, default: 100) - Maximum number of records
- `status` (str, optional) - Filter by status: pending, in_progress, completed, cancelled
- `priority` (str, optional) - Filter by priority: low, medium, high, critical

## Example API Usage

### Create a Task

```bash
curl -X POST "http://localhost:8000/api/tasks" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project",
    "description": "Finish the CRUD application",
    "status": "in_progress",
    "priority": "high"
  }'
```

### Get All Tasks

```bash
curl "http://localhost:8000/api/tasks"
```

### Get Filtered Tasks

```bash
curl "http://localhost:8000/api/tasks?status=completed&priority=high"
```

### Update a Task

```bash
curl -X PUT "http://localhost:8000/api/tasks/1" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed"
  }'
```

### Delete a Task

```bash
curl -X DELETE "http://localhost:8000/api/tasks/1"
```

### Get Statistics

```bash
curl "http://localhost:8000/api/tasks/stats/summary"
```

## Database Schema

### task_operation Table

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY | Task ID |
| title | VARCHAR(255) | NOT NULL | Task title |
| description | VARCHAR(1000) | NULL | Task description |
| status | VARCHAR(50) | DEFAULT 'pending' | Task status |
| priority | VARCHAR(50) | DEFAULT 'medium' | Task priority |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Last update timestamp |

**Status Values**: pending, in_progress, completed, cancelled

**Priority Values**: low, medium, high, critical

## Development Workflow

### Backend Development

```bash
cd backend

# Code formatting
make format

# Linting
make lint

# Type checking
make type-check

# Running tests
make test

# Coverage report
make coverage

# Clean up
make clean
```

### Frontend Development

```bash
cd frontend

# Start development server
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

## Testing

### Test with API Documentation

1. Start the backend server
2. Visit `http://localhost:8000/docs`
3. Try out the endpoints using the interactive Swagger UI

### Test with Frontend

1. Start both backend and frontend servers
2. Visit `http://localhost:3000`
3. Create, read, update, and delete tasks through the UI

## Troubleshooting

### Backend Issues

**Port 8000 already in use:**
```bash
# Change port in .env
API_PORT=8001
```

**Database connection error:**
- Verify DATABASE_URL in `.env`
- Check network connectivity to Neon
- Ensure SSL mode is enabled (sslmode=require)

**Module not found:**
```bash
# Reinstall dependencies
uv pip install -e .
```

### Frontend Issues

**API connection error:**
- Ensure backend is running on `http://localhost:8000`
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Verify CORS is enabled on backend

**Port 3000 already in use:**
```bash
npm run dev -- -p 3001
```

**Module errors:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

## Deployment

### Backend Deployment

1. Build the Docker image:
```bash
docker build -t task-crud-api .
docker run -p 8000:8000 task-crud-api
```

2. Or deploy to cloud platforms:
   - Heroku
   - Railway
   - Render
   - AWS
   - Google Cloud
   - Azure

### Frontend Deployment

1. Build for production:
```bash
npm run build
npm start
```

2. Deploy to cloud platforms:
   - Vercel (recommended for Next.js)
   - Netlify
   - GitHub Pages
   - AWS Amplify
   - Google Cloud
   - Azure

## Technology Stack

### Backend
- **FastAPI** - Modern web framework
- **SQLModel** - SQL database ORM
- **Pydantic** - Data validation
- **Alembic** - Database migrations
- **Uvicorn** - ASGI server
- **PostgreSQL** - Database (Neon)

### Frontend
- **Next.js 14** - React framework
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

## Performance Optimizations

### Backend
- Connection pooling with Neon
- Query optimization with SQLModel
- Proper indexing on database
- Logging for debugging
- Error handling and validation

### Frontend
- Server-side rendering with Next.js
- Code splitting and lazy loading
- Image optimization
- CSS optimization with Tailwind
- Client-side caching with React

## Security Best Practices

- Environment variables for sensitive data
- CORS configuration for API
- Input validation with Pydantic
- SQL injection prevention with ORM
- Type hints for type safety
- HTTPS support (production)

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Create a pull request

## License

MIT

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review backend/README.md or frontend/README.md
3. Check API documentation at `http://localhost:8000/docs`

## Next Steps

1. ✅ Backend setup with FastAPI and Neon
2. ✅ Frontend setup with Next.js
3. ✅ CRUD operations implemented
4. 🚀 Deploy to production
5. 📊 Monitor and optimize performance
6. 🔐 Implement authentication
7. 📝 Add more features as needed
