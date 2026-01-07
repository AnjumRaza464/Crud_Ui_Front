# Query Optimization

Optimize database queries to improve performance and reduce unnecessary database calls.

## N+1 Query Problem

### The Problem

```python
# Bad: Causes N+1 queries
users = session.exec(select(User)).all()
for user in users:
    print(f"{user.username}: {len(user.tasks)} tasks")
    # This triggers 1 query for each user!
```

With 100 users, this executes 101 queries (1 for users + 100 for each user's tasks).

### Solution 1: Eager Loading with selectinload()

```python
from sqlalchemy.orm import selectinload

users = session.exec(
    select(User).options(selectinload(User.tasks))
).all()

for user in users:
    print(f"{user.username}: {len(user.tasks)} tasks")
    # No additional queries!
```

### Solution 2: Explicit Join

For more control, use joins:

```python
from sqlmodel import select, func
from sqlalchemy.orm import joinedload

users = session.exec(
    select(User).options(joinedload(User.tasks))
).unique().all()
```

**Note**: Use `.unique()` to avoid duplicates when joining to multiple rows.

## Pagination

Avoid loading all records at once. Use limit and offset:

```python
def read_tasks(
    session: Session = Depends(get_session),
    skip: int = 0,
    limit: int = 10
):
    return session.exec(
        select(Task)
        .offset(skip)
        .limit(limit)
    ).all()

# Usage: /tasks?skip=0&limit=10
```

For cursor-based pagination (more efficient):

```python
def read_tasks(
    session: Session = Depends(get_session),
    cursor_id: Optional[int] = None,
    limit: int = 10
):
    query = select(Task)
    if cursor_id:
        query = query.where(Task.id > cursor_id)

    return session.exec(
        query.limit(limit + 1)
    ).all()
```

## Filtering and Where Clauses

### Basic Filtering

```python
# Get tasks by user
tasks = session.exec(
    select(Task).where(Task.user_id == user_id)
).all()

# Multiple conditions
tasks = session.exec(
    select(Task).where(
        Task.user_id == user_id,
        Task.completed == False
    )
).all()

# OR conditions
from sqlalchemy import or_

tasks = session.exec(
    select(Task).where(
        or_(
            Task.priority == "high",
            Task.completed == False
        )
    )
).all()
```

### IN Clauses

```python
user_ids = [1, 2, 3]
tasks = session.exec(
    select(Task).where(Task.user_id.in_(user_ids))
).all()
```

## Aggregations

### Count

```python
from sqlmodel import func

task_count = session.exec(
    select(func.count(Task.id)).where(Task.user_id == 1)
).one()
```

### Group By

```python
from sqlmodel import func

# Count tasks per user
results = session.exec(
    select(User.username, func.count(Task.id))
    .join(Task)
    .group_by(User.username)
).all()
```

### Sum, Average, Max, Min

```python
from sqlmodel import func

# Average task priority
avg = session.exec(
    select(func.avg(Task.priority))
).one()

# Max priority per user
results = session.exec(
    select(User.username, func.max(Task.priority))
    .join(Task)
    .group_by(User.username)
).all()
```

## Exists Queries

Check if records exist without loading them:

```python
from sqlalchemy import exists

# Check if user has completed tasks
has_completed = session.query(
    exists(select(1).where(Task.completed == True))
).scalar()
```

## Distinct Queries

```python
# Get distinct user IDs who have tasks
user_ids = session.exec(
    select(Task.user_id).distinct()
).all()
```

## Indexing Strategy for NEON

Create indexes on frequently queried columns:

```python
class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(index=True)  # Index on username
    email: str = Field(index=True)

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id", index=True)
    created_at: datetime = Field(index=True)
```

**NEON-specific**: Monitor your index usage. NEON charges for storage, so don't over-index.

## Connection Pooling with NEON

NEON has connection limits. Optimize pooling:

```python
from sqlalchemy.pool import NullPool

# For serverless/limited connections
engine = create_engine(
    os.getenv("DATABASE_URL"),
    poolclass=NullPool,  # Don't maintain a pool
)

# Or with strict limits
from sqlalchemy.pool import StaticPool
engine = create_engine(
    os.getenv("DATABASE_URL"),
    connect_args={"timeout": 10},
)
```
