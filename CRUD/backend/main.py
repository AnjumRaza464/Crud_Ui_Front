"""FastAPI CRUD Application for Task Operations."""

import logging
from contextlib import asynccontextmanager
from typing import List

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select

from config import settings
from database import create_db_and_tables, get_session
from models import (
    TaskOperation,
    TaskOperationCreate,
    TaskOperationRead,
    TaskOperationUpdate,
)

# Configure logging
logging.basicConfig(
    level=settings.log_level.upper(),
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan context manager for startup and shutdown events."""
    # Startup
    logger.info("Starting up application...")
    create_db_and_tables()
    logger.info("Application startup complete")
    yield
    # Shutdown
    logger.info("Shutting down application...")


# Create FastAPI app
app = FastAPI(
    title="Task CRUD API",
    description="FastAPI CRUD API for Task Operations with Neon PostgreSQL",
    version="1.0.0",
    lifespan=lifespan,
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", tags=["Health"])
def read_root() -> dict:
    """Health check endpoint."""
    logger.info("Health check called")
    return {"status": "ok", "message": "Task CRUD API is running"}


# CREATE - Create a new task
@app.post("/api/tasks", response_model=TaskOperationRead, tags=["Tasks"])
def create_task(
    task: TaskOperationCreate, session: Session = Depends(get_session)
) -> TaskOperation:
    """Create a new task operation.

    Args:
        task: Task data to create
        session: Database session

    Returns:
        Created task with ID and timestamps

    Raises:
        HTTPException: If task creation fails
    """
    try:
        logger.info(f"Creating new task: {task.title}")
        db_task = TaskOperation.model_validate(task)
        session.add(db_task)
        session.commit()
        session.refresh(db_task)
        logger.info(f"Task created successfully with ID: {db_task.id}")
        return db_task
    except Exception as e:
        logger.error(f"Error creating task: {e}")
        raise HTTPException(status_code=500, detail="Error creating task")


# READ - Get all tasks
@app.get("/api/tasks", response_model=List[TaskOperationRead], tags=["Tasks"])
def read_tasks(
    skip: int = 0,
    limit: int = 100,
    status: str = None,
    priority: str = None,
    session: Session = Depends(get_session),
) -> List[TaskOperation]:
    """Get all task operations with optional filtering.

    Args:
        skip: Number of records to skip
        limit: Maximum number of records to return
        status: Filter by task status (optional)
        priority: Filter by task priority (optional)
        session: Database session

    Returns:
        List of tasks
    """
    try:
        logger.info(
            f"Fetching tasks - skip: {skip}, limit: {limit}, status: {status}, priority: {priority}"
        )
        query = select(TaskOperation)

        if status:
            query = query.where(TaskOperation.status == status)
        if priority:
            query = query.where(TaskOperation.priority == priority)

        tasks = session.exec(query.offset(skip).limit(limit)).all()
        logger.info(f"Retrieved {len(tasks)} tasks")
        return tasks
    except Exception as e:
        logger.error(f"Error fetching tasks: {e}")
        raise HTTPException(status_code=500, detail="Error fetching tasks")


# READ - Get a specific task by ID
@app.get("/api/tasks/{task_id}", response_model=TaskOperationRead, tags=["Tasks"])
def read_task(
    task_id: int, session: Session = Depends(get_session)
) -> TaskOperation:
    """Get a specific task by ID.

    Args:
        task_id: Task ID to retrieve
        session: Database session

    Returns:
        Task details

    Raises:
        HTTPException: If task not found
    """
    try:
        logger.info(f"Fetching task with ID: {task_id}")
        task = session.get(TaskOperation, task_id)
        if not task:
            logger.warning(f"Task not found with ID: {task_id}")
            raise HTTPException(status_code=404, detail="Task not found")
        return task
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching task {task_id}: {e}")
        raise HTTPException(status_code=500, detail="Error fetching task")


# UPDATE - Update a task
@app.put("/api/tasks/{task_id}", response_model=TaskOperationRead, tags=["Tasks"])
def update_task(
    task_id: int,
    task_update: TaskOperationUpdate,
    session: Session = Depends(get_session),
) -> TaskOperation:
    """Update a task operation.

    Args:
        task_id: Task ID to update
        task_update: Updated task data
        session: Database session

    Returns:
        Updated task

    Raises:
        HTTPException: If task not found or update fails
    """
    try:
        logger.info(f"Updating task with ID: {task_id}")
        task = session.get(TaskOperation, task_id)
        if not task:
            logger.warning(f"Task not found with ID: {task_id}")
            raise HTTPException(status_code=404, detail="Task not found")

        # Update only provided fields
        update_data = task_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(task, field, value)

        session.add(task)
        session.commit()
        session.refresh(task)
        logger.info(f"Task {task_id} updated successfully")
        return task
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating task {task_id}: {e}")
        raise HTTPException(status_code=500, detail="Error updating task")


# DELETE - Delete a task
@app.delete("/api/tasks/{task_id}", tags=["Tasks"])
def delete_task(
    task_id: int, session: Session = Depends(get_session)
) -> dict:
    """Delete a task operation.

    Args:
        task_id: Task ID to delete
        session: Database session

    Returns:
        Success message

    Raises:
        HTTPException: If task not found or deletion fails
    """
    try:
        logger.info(f"Deleting task with ID: {task_id}")
        task = session.get(TaskOperation, task_id)
        if not task:
            logger.warning(f"Task not found with ID: {task_id}")
            raise HTTPException(status_code=404, detail="Task not found")

        session.delete(task)
        session.commit()
        logger.info(f"Task {task_id} deleted successfully")
        return {"message": f"Task {task_id} deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting task {task_id}: {e}")
        raise HTTPException(status_code=500, detail="Error deleting task")


# GET - Task statistics
@app.get("/api/tasks/stats/summary", tags=["Statistics"])
def get_task_stats(session: Session = Depends(get_session)) -> dict:
    """Get task statistics summary.

    Args:
        session: Database session

    Returns:
        Task statistics including counts by status and priority
    """
    try:
        logger.info("Fetching task statistics")
        all_tasks = session.exec(select(TaskOperation)).all()

        stats = {
            "total_tasks": len(all_tasks),
            "by_status": {},
            "by_priority": {},
        }

        for task in all_tasks:
            stats["by_status"][task.status] = (
                stats["by_status"].get(task.status, 0) + 1
            )
            stats["by_priority"][task.priority] = (
                stats["by_priority"].get(task.priority, 0) + 1
            )

        logger.info(f"Statistics retrieved: {stats}")
        return stats
    except Exception as e:
        logger.error(f"Error fetching statistics: {e}")
        raise HTTPException(status_code=500, detail="Error fetching statistics")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host=settings.api_host,
        port=settings.api_port,
        reload=settings.api_reload,
    )
