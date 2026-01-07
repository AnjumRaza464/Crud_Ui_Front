# NEON Database Configuration

NEON is a serverless PostgreSQL platform. Proper configuration is essential for reliable connections.

## Connection String Format

NEON provides a PostgreSQL connection string. Get it from your NEON dashboard:

```
postgresql://username:password@host.neon.tech/database_name
```

### Environment Setup

Create a `.env` file:

```
DATABASE_URL=postgresql://username:password@host.neon.tech/database_name
```

Load it in your app:

```python
from dotenv import load_dotenv
import os

load_dotenv()
engine = create_engine(os.getenv("DATABASE_URL"))
```

## Engine Configuration

### Basic Configuration

```python
from sqlmodel import create_engine

engine = create_engine(
    os.getenv("DATABASE_URL"),
    echo=False,  # Set True for debugging
    echo_pool=False,  # Connection pool logging
)
```

### Recommended for NEON

```python
from sqlalchemy.pool import NullPool
from sqlalchemy import event

engine = create_engine(
    os.getenv("DATABASE_URL"),
    echo=False,
    poolclass=NullPool,  # Important for Neon's connection limits
    connect_args={
        "timeout": 10,
    }
)

# Optional: Add connection recycling for long-lived connections
@event.listens_for(engine, "connect")
def receive_connect(dbapi_conn, connection_record):
    cursor = dbapi_conn.cursor()
    cursor.execute("SET timezone = 'UTC'")
    cursor.close()
```

### Connection Pooling Strategies

**NullPool (Recommended)**
- No persistent connection pool
- Good for serverless environments
- Slightly higher latency per query
- No connection limit issues

```python
from sqlalchemy.pool import NullPool
engine = create_engine(
    os.getenv("DATABASE_URL"),
    poolclass=NullPool,
)
```

**With Connection Limits**

```python
engine = create_engine(
    os.getenv("DATABASE_URL"),
    pool_size=5,
    max_overflow=10,
    pool_recycle=3600,  # Recycle connections every hour
)
```

**For Gunicorn/Production**

```python
from sqlalchemy.pool import QueuePool

engine = create_engine(
    os.getenv("DATABASE_URL"),
    poolclass=QueuePool,
    pool_size=5,
    max_overflow=10,
    pool_pre_ping=True,  # Test connections before using
    pool_recycle=3600,
)
```

## Session Management

Always use proper session management:

```python
from sqlmodel import Session

def get_session():
    with Session(engine) as session:
        yield session
```

Never leak sessions:

```python
# Bad - session stays open
session = Session(engine)
result = session.exec(select(Task)).all()
# session is never closed!

# Good - automatic cleanup
with Session(engine) as session:
    result = session.exec(select(Task)).all()
# session is automatically closed

# Good - with FastAPI dependency
def get_session():
    with Session(engine) as session:
        yield session
```

## NEON Branching (Optional Advanced Feature)

NEON offers database branching for development and testing:

```python
# Development branch connection
DEV_DATABASE_URL = "postgresql://user:pass@dev-branch.neon.tech/db"

# Production branch connection
PROD_DATABASE_URL = "postgresql://user:pass@prod-branch.neon.tech/db"

# Use env variable to switch
engine = create_engine(os.getenv("DATABASE_URL"))
```

## Handling Connection Errors

### Retry Logic

```python
from sqlalchemy import event
from sqlalchemy.pool import Pool
import time

@event.listens_for(Pool, "connect")
def receive_connect(dbapi_conn, connection_record):
    connection_record.info['connect_time'] = time.time()

@event.listens_for(Pool, "checkout")
def receive_checkout(dbapi_conn, connection_record, connection_proxy):
    # Handle stale connections
    pass
```

### With Tenacity (Retry Library)

```bash
uv add tenacity
```

```python
from tenacity import retry, stop_after_attempt, wait_exponential

@retry(
    stop=stop_after_attempt(3),
    wait=wait_exponential(multiplier=1, min=2, max=10),
)
def query_with_retry():
    with Session(engine) as session:
        return session.exec(select(Task)).all()
```

## SSL/TLS Connections

NEON enforces SSL by default. SQLModel/SQLAlchemy handles this automatically. If you need custom SSL:

```python
engine = create_engine(
    os.getenv("DATABASE_URL"),
    connect_args={
        "sslmode": "require",
    }
)
```

## Monitoring and Debugging

### Query Logging

```python
import logging

logging.basicConfig()
logging.getLogger('sqlalchemy.engine').setLevel(logging.INFO)
```

### NEON Dashboard

Monitor from the NEON dashboard:
- Active connections
- Query performance
- Storage usage
- CPU utilization

## Free Tier Limits (NEON)

If using NEON's free tier, be aware of:
- 512 MB storage
- 3 branches
- 500 MB project backup retention
- Limited concurrent connections

Upgrade to paid plan for:
- More storage and backups
- Priority support
- More branches
- Higher connection limits
