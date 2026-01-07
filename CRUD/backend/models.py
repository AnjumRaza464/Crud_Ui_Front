"""SQLModel for Task Operations."""

from datetime import datetime
from typing import Optional

from sqlmodel import Field, SQLModel


class TaskOperationBase(SQLModel):
    """Base model for Task Operation."""

    title: str = Field(..., min_length=1, max_length=255, description="Task title")
    description: Optional[str] = Field(
        default=None, max_length=1000, description="Task description"
    )
    status: str = Field(
        default="pending",
        description="Task status: pending, in_progress, completed, cancelled",
    )
    priority: str = Field(
        default="medium",
        description="Task priority: low, medium, high, critical",
    )


class TaskOperation(TaskOperationBase, table=True):
    """Task Operation model for database."""

    __tablename__ = "task_operation"

    id: Optional[int] = Field(default=None, primary_key=True)
    created_at: datetime = Field(
        default_factory=datetime.utcnow, description="Task creation timestamp"
    )
    updated_at: datetime = Field(
        default_factory=datetime.utcnow, description="Task last update timestamp"
    )


class TaskOperationCreate(TaskOperationBase):
    """Schema for creating a task."""

    pass


class TaskOperationUpdate(SQLModel):
    """Schema for updating a task."""

    title: Optional[str] = Field(default=None, max_length=255)
    description: Optional[str] = Field(default=None, max_length=1000)
    status: Optional[str] = None
    priority: Optional[str] = None


class TaskOperationRead(TaskOperationBase):
    """Schema for reading a task."""

    id: int
    created_at: datetime
    updated_at: datetime
