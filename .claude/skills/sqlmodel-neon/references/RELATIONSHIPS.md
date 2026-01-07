# Database Relationships

## One-to-Many Relationships

The most common relationship type. A parent entity has many child entities.

### Example: Users and Tasks

```python
from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, List

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(index=True)
    tasks: List["Task"] = Relationship(back_populates="user")

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    user_id: int = Field(foreign_key="user.id")
    user: Optional[User] = Relationship(back_populates="tasks")
```

### Cascade Behaviors

Control what happens when a parent is deleted:

```python
class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str
    tasks: List["Task"] = Relationship(
        back_populates="user",
        sa_relationship_kwargs={"cascade": "all, delete"}
    )
```

Common cascade options:
- `"all, delete"` - Delete all child records when parent is deleted
- `"all, delete-orphan"` - Delete children and remove them from parent
- `"all"` - Persist changes but don't delete

## Many-to-Many Relationships

Two entities that can have multiple relationships with each other.

### Example: Users and Groups

```python
class GroupLink(SQLModel, table=True):
    group_id: Optional[int] = Field(default=None, foreign_key="group.id", primary_key=True)
    user_id: Optional[int] = Field(default=None, foreign_key="user.id", primary_key=True)

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str
    groups: List["Group"] = Relationship(
        back_populates="users",
        link_model=GroupLink
    )

class Group(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    users: List["User"] = Relationship(
        back_populates="groups",
        link_model=GroupLink
    )
```

## Self-Referential Relationships

A model that has a relationship to itself (e.g., organizational hierarchy).

```python
class Employee(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    manager_id: Optional[int] = Field(default=None, foreign_key="employee.id")
    manager: Optional["Employee"] = Relationship(
        back_populates="subordinates",
        sa_relationship_kwargs={"remote_side": "Employee.id"}
    )
    subordinates: List["Employee"] = Relationship(back_populates="manager")
```

## Lazy Loading vs Eager Loading

### Lazy Loading (Default)
Related objects are loaded only when accessed. Can cause N+1 query problems:

```python
users = session.exec(select(User)).all()
for user in users:
    print(user.tasks)  # Triggers query for each user
```

### Eager Loading with selectinload()
Load relationships in a single query:

```python
from sqlalchemy.orm import selectinload

users = session.exec(
    select(User).options(selectinload(User.tasks))
).all()
for user in users:
    print(user.tasks)  # No additional queries
```

## Filtering on Relationships

Filter parent by child attributes:

```python
from sqlmodel import select

# Get users with at least one completed task
query = select(User).where(Task.completed == True)
users = session.exec(query).all()

# Or using any()
query = select(User).where(User.tasks.any(Task.completed == True))
users = session.exec(query).all()
```

## Avoiding Circular References

When defining relationships with `Relationship()`, use string references to avoid circular imports:

```python
class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    tasks: List["Task"] = Relationship(back_populates="user")

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    user: Optional[User] = Relationship(back_populates="tasks")
```

The strings `"Task"` and `"User"` tell SQLModel to resolve them at runtime.
