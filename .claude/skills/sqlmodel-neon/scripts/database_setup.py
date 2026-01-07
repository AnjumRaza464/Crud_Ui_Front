# Database Setup Template
# Use this as app/database.py in your FastAPI project

import os
from dotenv import load_dotenv
from sqlmodel import SQLModel, create_engine, Session
from sqlalchemy.pool import NullPool, QueuePool
from sqlalchemy import event

# Load environment variables
load_dotenv()

# Get database URL from environment
DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise ValueError("DATABASE_URL environment variable not set")

# ============================================================================
# ENGINE CONFIGURATION
# ============================================================================

# For development with Neon (recommended)
engine = create_engine(
    DATABASE_URL,
    echo=False,  # Set to True for SQL debugging
    poolclass=NullPool,  # Important for serverless NEON
    connect_args={
        "timeout": 10,
    }
)

# Alternative: For production with pooling
# engine = create_engine(
#     DATABASE_URL,
#     echo=False,
#     poolclass=QueuePool,
#     pool_size=5,
#     max_overflow=10,
#     pool_pre_ping=True,  # Test connections before use
#     pool_recycle=3600,   # Recycle connections hourly
# )

# ============================================================================
# CONNECTION EVENTS (Optional)
# ============================================================================

@event.listens_for(engine, "connect")
def receive_connect(dbapi_conn, connection_record):
    """Called when a raw DBAPI connection is first created."""
    # Set timezone to UTC
    cursor = dbapi_conn.cursor()
    cursor.execute("SET timezone = 'UTC'")
    cursor.close()


# ============================================================================
# DATABASE INITIALIZATION
# ============================================================================

def create_db_and_tables():
    """Create all tables defined in SQLModel models."""
    SQLModel.metadata.create_all(engine)


def init_db():
    """Initialize database (call once on startup)."""
    create_db_and_tables()


# ============================================================================
# SESSION DEPENDENCY FOR FASTAPI
# ============================================================================

def get_session():
    """Dependency for FastAPI endpoints to get database session."""
    with Session(engine) as session:
        yield session


# ============================================================================
# STARTUP/SHUTDOWN FOR FASTAPI
# ============================================================================

async def lifespan_startup():
    """Called when application starts."""
    init_db()
    print("Database initialized")


async def lifespan_shutdown():
    """Called when application shuts down."""
    print("Database connection closed")


# ============================================================================
# FASTAPI INTEGRATION EXAMPLE
# ============================================================================

# In your main.py:
#
# from contextlib import asynccontextmanager
# from fastapi import FastAPI
# from app.database import lifespan_startup, lifespan_shutdown, get_session
#
# @asynccontextmanager
# async def lifespan(app: FastAPI):
#     await lifespan_startup()
#     yield
#     await lifespan_shutdown()
#
# app = FastAPI(lifespan=lifespan)


# ============================================================================
# TESTING DATABASE (SQLite in-memory)
# ============================================================================

def get_test_engine():
    """Create an in-memory SQLite engine for testing."""
    from sqlalchemy.pool import StaticPool

    test_engine = create_engine(
        "sqlite:///:memory:",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    SQLModel.metadata.create_all(test_engine)
    return test_engine


def get_test_session():
    """Get session for testing."""
    test_engine = get_test_engine()
    with Session(test_engine) as session:
        yield session


# ============================================================================
# ASYNC DATABASE (Optional - for async SQLAlchemy 2.0)
# ============================================================================

# If using async SQLAlchemy:
# from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
# from sqlalchemy.orm import sessionmaker
#
# ASYNC_DATABASE_URL = os.getenv("ASYNC_DATABASE_URL")
#
# async_engine = create_async_engine(
#     ASYNC_DATABASE_URL,
#     echo=False,
#     future=True,
# )
#
# async_session_maker = sessionmaker(
#     async_engine,
#     class_=AsyncSession,
#     expire_on_commit=False,
# )
#
# async def get_async_session():
#     async with async_session_maker() as session:
#         yield session
