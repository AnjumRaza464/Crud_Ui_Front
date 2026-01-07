---
name: SQLModel NEON Database Operations
description: Database design and management for FastAPI applications using SQLModel with NEON cloud platform. Use when building, creating, or managing database schemas, models, relationships, CRUD endpoints, migrations, and query optimization. Specializes in creating SQLModel models, FastAPI endpoints with dependency injection, NEON connection management, database migrations with Alembic, complex relationships (one-to-many, many-to-many), query optimization, and transaction management.
---

# SQLModel NEON Database Operations

Comprehensive guidance for building and managing databases in FastAPI applications using SQLModel and NEON cloud database platform.

## Quick Start

### Database Connection Setup

```python
from fastapi import FastAPI, Depends
from sqlmodel import SQLModel, create_engine, Session
import os
from dotenv import load_dotenv

load_dotenv()
engine = create_engine(os.getenv("DATABASE_URL"), echo=True)

def get_session():
    with Session(engine) as session:
        yield session

app = FastAPI()
```

### Define a Model

```python
from sqlmodel import SQLModel, Field
from typing import Optional

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    description: Optional[str] = None
```

### Create a CRUD Endpoint

```python
from fastapi import Depends
from sqlmodel import select

@app.post("/task")
async def create_task(task: Task, session: Session = Depends(get_session)):
    session.add(task)
    session.commit()
    session.refresh(task)
    return task

@app.get("/tasks")
async def read_tasks(session: Session = Depends(get_session)):
    return session.exec(select(Task)).all()
```

## Core Workflows

### 1. Creating Models with Relationships

When designing models, refer to [RELATIONSHIPS.md](references/RELATIONSHIPS.md) for patterns:
- One-to-many relationships
- Many-to-many relationships
- Self-referential relationships
- Cascade behaviors

### 2. Building CRUD Endpoints

Use consistent patterns for FastAPI endpoints:
- **POST** for creation (validate input, return created object)
- **GET** for retrieval (handle not found errors gracefully)
- **PUT/PATCH** for updates (partial updates, return updated object)
- **DELETE** for deletion (return success status)

Always use dependency injection with `Depends(get_session)` for session management.

### 3. Managing Database Migrations

For schema changes and version control, refer to [MIGRATIONS.md](references/MIGRATIONS.md) for:
- Setting up Alembic
- Creating migration files
- Handling NEON with migrations
- Reversing migrations safely

### 4. Query Optimization

Optimize database queries to avoid N+1 problems and improve performance. See [QUERY_OPTIMIZATION.md](references/QUERY_OPTIMIZATION.md) for:
- Eager loading with `selectinload()`
- Query patterns for complex joins
- Pagination and filtering
- Index strategies for NEON

### 5. NEON-Specific Configuration

NEON-specific setup and best practices. See [NEON_CONFIG.md](references/NEON_CONFIG.md) for:
- Connection string format
- Connection pooling
- Environment variable setup
- Handling connection limits

## Common Patterns

### Session Management

Always use the dependency injection pattern for session management. This ensures proper cleanup:

```python
def get_session():
    with Session(engine) as session:
        yield session
```

### Error Handling

Return appropriate HTTP responses for database operations:

```python
@app.get("/task/{task_id}")
async def read_task(task_id: int, session: Session = Depends(get_session)):
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task
```

### Validation Models

Use separate input/output models for better API design:

```python
class TaskCreate(SQLModel):
    title: str
    description: Optional[str] = None

class TaskUpdate(SQLModel):
    title: Optional[str] = None
    description: Optional[str] = None

@app.post("/task", response_model=Task)
async def create_task(task_data: TaskCreate, session: Session = Depends(get_session)):
    db_task = Task.from_orm(task_data)
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task
```

## Helper Scripts

The `scripts/` directory contains templates for common operations:

- `crud_template.py` - Complete CRUD endpoint example
- `model_template.py` - Model definition with relationships
- `migration_helper.py` - Database migration automation

## Resources

- **Database Design**: [RELATIONSHIPS.md](references/RELATIONSHIPS.md) - Relationship patterns and best practices
- **Migrations**: [MIGRATIONS.md](references/MIGRATIONS.md) - Alembic setup and migration workflows
- **Query Optimization**: [QUERY_OPTIMIZATION.md](references/QUERY_OPTIMIZATION.md) - Performance tuning
- **NEON Configuration**: [NEON_CONFIG.md](references/NEON_CONFIG.md) - NEON-specific setup
- **Best Practices**: [BEST_PRACTICES.md](references/BEST_PRACTICES.md) - General patterns and conventions

## Integration with FastAPI

This skill works seamlessly with FastAPI's dependency injection system. Always:

1. Define models with `table=True` for database tables
2. Use `Session = Depends(get_session)` for endpoints
3. Use `select()` for queries instead of filter chains
4. Commit and refresh after modifications
5. Handle exceptions with `HTTPException`
