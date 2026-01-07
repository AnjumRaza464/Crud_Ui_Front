# SQLModel Best Practices

## Project Organization

### Directory Structure

```
project/
├── app/
│   ├── __init__.py
│   ├── main.py          # FastAPI app
│   ├── database.py      # Engine and session
│   ├── models/          # SQLModel models
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── task.py
│   │   └── ...
│   ├── schemas/         # Pydantic schemas (input/output)
│   │   ├── __init__.py
│   │   ├── user.py
│   │   └── task.py
│   └── routes/          # API endpoints
│       ├── __init__.py
│       ├── users.py
│       └── tasks.py
├── migrations/          # Alembic migrations
├── .env
├── .env.example
└── pyproject.toml
```

## Model Design

### Separation of Concerns

Separate database models from API schemas:

```python
# models/user.py (Database model)
class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(unique=True, index=True)
    email: str
    hashed_password: str

# schemas/user.py (API schemas)
class UserCreate(SQLModel):
    username: str
    email: str
    password: str  # Never return in response

class UserRead(SQLModel):
    id: int
    username: str
    email: str
    # No password!

class UserUpdate(SQLModel):
    username: Optional[str] = None
    email: Optional[str] = None
```

### Field Validation

Use Field constraints for validation:

```python
from typing import Optional
from sqlmodel import SQLModel, Field

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = Field(max_length=2000)
    priority: int = Field(ge=1, le=5)  # Range 1-5
```

### Timestamps

Always include created/updated timestamps:

```python
from datetime import datetime

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
```

## API Endpoints

### CRUD Pattern

```python
from fastapi import APIRouter, HTTPException, Depends, status
from sqlmodel import Session, select
from app.database import get_session
from app.models import Task
from app.schemas import TaskCreate, TaskRead, TaskUpdate

router = APIRouter(prefix="/tasks", tags=["tasks"])

# CREATE
@router.post("", response_model=TaskRead, status_code=status.HTTP_201_CREATED)
async def create_task(
    task_data: TaskCreate,
    session: Session = Depends(get_session)
):
    task = Task.from_orm(task_data)
    session.add(task)
    session.commit()
    session.refresh(task)
    return task

# READ - All
@router.get("", response_model=list[TaskRead])
async def read_tasks(
    session: Session = Depends(get_session),
    skip: int = 0,
    limit: int = 10
):
    return session.exec(
        select(Task).offset(skip).limit(limit)
    ).all()

# READ - One
@router.get("/{task_id}", response_model=TaskRead)
async def read_task(
    task_id: int,
    session: Session = Depends(get_session)
):
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task

# UPDATE
@router.put("/{task_id}", response_model=TaskRead)
async def update_task(
    task_id: int,
    task_data: TaskUpdate,
    session: Session = Depends(get_session)
):
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    task_update_data = task_data.dict(exclude_unset=True)
    for key, value in task_update_data.items():
        setattr(task, key, value)

    session.add(task)
    session.commit()
    session.refresh(task)
    return task

# DELETE
@router.delete("/{task_id}")
async def delete_task(
    task_id: int,
    session: Session = Depends(get_session)
):
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    session.delete(task)
    session.commit()
    return {"ok": True}
```

## Error Handling

### HTTP Status Codes

- `201` - Resource created
- `400` - Bad request (validation error)
- `404` - Not found
- `409` - Conflict (duplicate, constraint violation)
- `500` - Server error

```python
from fastapi import HTTPException, status

# Not found
raise HTTPException(
    status_code=status.HTTP_404_NOT_FOUND,
    detail="Resource not found"
)

# Duplicate
raise HTTPException(
    status_code=status.HTTP_409_CONFLICT,
    detail="Resource already exists"
)

# Validation error
raise HTTPException(
    status_code=status.HTTP_400_BAD_REQUEST,
    detail="Invalid input"
)
```

## Query Patterns

### Filtering

```python
def read_tasks(
    session: Session = Depends(get_session),
    user_id: Optional[int] = None,
    completed: Optional[bool] = None,
):
    query = select(Task)

    if user_id is not None:
        query = query.where(Task.user_id == user_id)

    if completed is not None:
        query = query.where(Task.completed == completed)

    return session.exec(query).all()
```

### Eager Loading

```python
from sqlalchemy.orm import selectinload

users = session.exec(
    select(User).options(selectinload(User.tasks))
).all()
```

### Counting

```python
from sqlmodel import func

count = session.exec(
    select(func.count(Task.id)).where(Task.user_id == user_id)
).one()
```

## Transaction Management

### Explicit Transactions

```python
try:
    task = Task(title="Test", user_id=1)
    session.add(task)
    session.commit()
except Exception as e:
    session.rollback()
    raise HTTPException(status_code=400, detail=str(e))
finally:
    session.close()
```

### Rollback Safety

```python
def create_task_with_related(task_data, session):
    try:
        task = Task(**task_data)
        session.add(task)
        session.flush()  # Execute query but don't commit

        # Create related objects
        related = RelatedModel(task_id=task.id)
        session.add(related)
        session.commit()
    except:
        session.rollback()
        raise
```

## Performance Tips

1. **Use pagination** - Never return all records without limit
2. **Eager load relationships** - Avoid N+1 queries with `selectinload()`
3. **Create indexes** - On foreign keys and frequently filtered columns
4. **Use pooling** - Configure appropriate pool strategy for NEON
5. **Monitor queries** - Use `echo=True` in development to see actual SQL
6. **Batch operations** - Use bulk insert/update for multiple records
7. **Avoid lazy loading** - Load relationships eagerly when possible

## Security

### SQL Injection Prevention

SQLModel uses parameterized queries by default - SQLi is not possible:

```python
# Safe - parameterized
user_id = 1
tasks = session.exec(select(Task).where(Task.user_id == user_id)).all()
```

### Input Validation

Use Pydantic validators:

```python
from pydantic import validator

class TaskCreate(SQLModel):
    title: str

    @validator('title')
    def title_not_empty(cls, v):
        if not v or not v.strip():
            raise ValueError('Title cannot be empty')
        return v.strip()
```

### Sensitive Data

Never store plain text passwords or secrets:

```python
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

class User(SQLModel, table=True):
    hashed_password: str  # Never plain text

def hash_password(password: str) -> str:
    return pwd_context.hash(password)
```

## Testing

Create test fixtures with in-memory SQLite:

```python
from sqlmodel import create_engine
from sqlmodel.pool import StaticPool

@pytest.fixture(name="session")
def session_fixture():
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    SQLModel.metadata.create_all(engine)
    with Session(engine) as session:
        yield session
```
