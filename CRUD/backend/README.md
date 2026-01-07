# Task CRUD API

FastAPI CRUD API for Task Operations with Neon PostgreSQL database.

## Features

- Full CRUD operations (Create, Read, Update, Delete)
- Task filtering by status and priority
- Task statistics endpoint
- Proper error handling and logging
- Type hints and validation with Pydantic
- CORS support for frontend integration
- SQLModel ORM with async support

## Setup

### 1. Install Dependencies

Using UV (recommended):

```bash
uv pip install -e .
```

Or with pip:

```bash
pip install -e .
```

For development dependencies:

```bash
uv pip install -e ".[dev]"
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update with your Neon database connection:

```bash
cp .env.example .env
```

Update the `DATABASE_URL` in `.env`:

```
DATABASE_URL=postgresql://neondb_owner:npg_XqKZkusj21og@ep-cold-meadow-a4wvm3h7-pooler.us-east-1.aws.neon.tech/testing-db?sslmode=require&channel_binding=require
```

### 3. Initialize Database

```bash
make db-init
```

This will create the `task_operation` table.

### 4. Run the API

```bash
make run
```

The API will be available at `http://localhost:8000`

Access the interactive API documentation at `http://localhost:8000/docs`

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

## Example Usage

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

### Get Specific Task
```bash
curl "http://localhost:8000/api/tasks/1"
```

### Update a Task
```bash
curl -X PUT "http://localhost:8000/api/tasks/1" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed",
    "priority": "high"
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

## Development

### Code Formatting
```bash
make format
```

### Linting
```bash
make lint
```

### Type Checking
```bash
make type-check
```

### Running Tests
```bash
make test
```

### Coverage Report
```bash
make coverage
```

## Project Structure

```
backend/
├── main.py              # FastAPI application and endpoints
├── config.py            # Configuration and environment variables
├── database.py          # Database connection and session management
├── models.py            # SQLModel definitions
├── pyproject.toml       # Project dependencies
├── .env                 # Environment variables (not in git)
├── .env.example         # Example environment variables
├── .gitignore           # Git ignore rules
├── Makefile             # Development commands
└── README.md            # This file
```

## Database Schema

### task_operation Table

| Column | Type | Description |
|--------|------|-------------|
| id | Integer | Primary key |
| title | String | Task title (required, max 255 chars) |
| description | String | Task description (optional, max 1000 chars) |
| status | String | Task status: pending, in_progress, completed, cancelled |
| priority | String | Task priority: low, medium, high, critical |
| created_at | DateTime | Creation timestamp |
| updated_at | DateTime | Last update timestamp |

## Troubleshooting

### Database Connection Error
- Verify `DATABASE_URL` in `.env` is correct
- Check network connectivity to Neon database
- Ensure SSL mode is enabled (sslmode=require)

### Module Not Found
- Ensure you've installed dependencies with `uv pip install -e .`
- Check Python version is 3.9+

### Port Already in Use
- Change `API_PORT` in `.env` to a different port
- Or kill the process using port 8000

## License

MIT
