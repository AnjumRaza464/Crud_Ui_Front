# SQLModel Template
# Copy and adapt this for your database models

from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, List
from datetime import datetime

# ============================================================================
# Simple Model (No Relationships)
# ============================================================================

class Task(SQLModel, table=True):
    """A simple task model."""
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=2000)
    completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


# ============================================================================
# One-to-Many Relationship
# ============================================================================

class User(SQLModel, table=True):
    """User with many tasks."""
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(unique=True, index=True, min_length=3, max_length=50)
    email: str = Field(unique=True, index=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)

    # Relationship: User has many Tasks
    tasks: List["Task"] = Relationship(back_populates="user")


class TaskWithUser(SQLModel, table=True):
    """Task that belongs to a user."""
    __tablename__ = "task"  # Use same table name if needed

    id: Optional[int] = Field(default=None, primary_key=True)
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = None
    completed: bool = Field(default=False)
    user_id: int = Field(foreign_key="user.id")
    created_at: datetime = Field(default_factory=datetime.utcnow)

    # Relationship: Task belongs to User
    user: Optional[User] = Relationship(back_populates="tasks")


# ============================================================================
# Many-to-Many Relationship
# ============================================================================

# Link table for many-to-many
class UserGroupLink(SQLModel, table=True):
    """Links users to groups."""
    user_id: Optional[int] = Field(
        default=None,
        foreign_key="user.id",
        primary_key=True
    )
    group_id: Optional[int] = Field(
        default=None,
        foreign_key="group.id",
        primary_key=True
    )


class Group(SQLModel, table=True):
    """Group that contains many users."""
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str = Field(unique=True, index=True, min_length=1, max_length=100)
    description: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    # Relationship: Group has many Users through UserGroupLink
    users: List["User"] = Relationship(
        back_populates="groups",
        link_model=UserGroupLink
    )


class UserWithGroups(SQLModel, table=True):
    """User that belongs to many groups."""
    __tablename__ = "user"  # Use same table name if needed

    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(unique=True, index=True)
    email: str = Field(unique=True, index=True)

    # Relationship: User has many Groups through UserGroupLink
    groups: List["Group"] = Relationship(
        back_populates="users",
        link_model=UserGroupLink
    )


# ============================================================================
# Self-Referential Relationship
# ============================================================================

class Employee(SQLModel, table=True):
    """Employee with manager relationship."""
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    manager_id: Optional[int] = Field(default=None, foreign_key="employee.id")
    created_at: datetime = Field(default_factory=datetime.utcnow)

    # Self-referential: Employee has a manager (another Employee)
    manager: Optional["Employee"] = Relationship(
        back_populates="subordinates",
        sa_relationship_kwargs={"remote_side": "Employee.id"}
    )
    # Employee can have subordinates
    subordinates: List["Employee"] = Relationship(back_populates="manager")


# ============================================================================
# Complex Model with Multiple Relationships
# ============================================================================

class Project(SQLModel, table=True):
    """Project with tasks and team members."""
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str = Field(index=True, min_length=1, max_length=200)
    description: Optional[str] = None
    owner_id: int = Field(foreign_key="user.id")
    status: str = Field(default="active")  # active, archived, completed
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    # Owner of the project
    owner: Optional[User] = Relationship()
    # Tasks in the project
    tasks: List["ProjectTask"] = Relationship(back_populates="project")


class ProjectTask(SQLModel, table=True):
    """Task within a project."""
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = None
    project_id: int = Field(foreign_key="project.id")
    assigned_to_id: Optional[int] = Field(default=None, foreign_key="user.id")
    priority: int = Field(default=3, ge=1, le=5)  # 1-5 scale
    completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)

    # Relationships
    project: Optional[Project] = Relationship(back_populates="tasks")
    assigned_to: Optional[User] = Relationship()


# ============================================================================
# API Schemas (Separate from DB Models)
# ============================================================================

class TaskCreate(SQLModel):
    """Input schema for creating a task."""
    title: str
    description: Optional[str] = None


class TaskRead(SQLModel):
    """Output schema for reading a task."""
    id: int
    title: str
    description: Optional[str] = None
    completed: bool
    created_at: datetime


class TaskUpdate(SQLModel):
    """Schema for updating a task."""
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None
