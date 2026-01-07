# Advanced Type Hints Guide

## Basic Type Hints

```python
from typing import Optional, List, Dict, Set, Tuple, Union, Any, Callable

# Primitives
name: str = "John"
age: int = 30
height: float = 5.9
is_active: bool = True

# Collections
names: List[str] = ["John", "Jane"]
scores: Dict[str, int] = {"John": 100, "Jane": 95}
unique_ids: Set[int] = {1, 2, 3}
pair: Tuple[str, int] = ("John", 30)

# Optional (can be None)
email: Optional[str] = None

# Union types
result: Union[str, int] = "success"

# Functions
def greet(name: str) -> str:
    return f"Hello, {name}"

def process_data(data: List[Dict[str, Any]]) -> Dict[str, int]:
    return {}

def callback(error: Optional[Exception] = None) -> None:
    pass
```

## Dataclasses and TypedDict

```python
from dataclasses import dataclass, field
from typing import TypedDict, Optional, List

# Dataclass: immutable, type-safe data storage
@dataclass
class User:
    """Represents a user."""
    id: int
    name: str
    email: Optional[str] = None
    created_at: str = field(default_factory=lambda: "2024-01-01")

    def __post_init__(self) -> None:
        """Validate after initialization."""
        if not self.name:
            raise ValueError("Name required")

# TypedDict: for dictionaries with specific keys and types
class UserDict(TypedDict):
    """User data as dictionary."""
    id: int
    name: str
    email: Optional[str]

user_dict: UserDict = {
    "id": 1,
    "name": "John",
    "email": "john@example.com",
}
```

## Generic Types

```python
from typing import Generic, TypeVar, List

T = TypeVar('T')  # Generic type variable

class Repository(Generic[T]):
    """Generic repository pattern."""

    def __init__(self) -> None:
        self._items: List[T] = []

    def add(self, item: T) -> None:
        self._items.append(item)

    def get_all(self) -> List[T]:
        return self._items

# Usage
user_repo: Repository[User] = Repository()
user_repo.add(User(id=1, name="John"))
```

## Protocols (Structural Subtyping)

```python
from typing import Protocol, runtime_checkable

@runtime_checkable
class Drawable(Protocol):
    """Anything that can be drawn."""

    def draw(self) -> str:
        ...

class Circle:
    def draw(self) -> str:
        return "O"

class Square:
    def draw(self) -> str:
        return "[]"

def render(shape: Drawable) -> None:
    print(shape.draw())

render(Circle())   # Works
render(Square())   # Works
```

## Callable Types

```python
from typing import Callable, Optional

# Function that takes str and returns int
Handler = Callable[[str], int]

def process(value: str, handler: Callable[[str], int]) -> int:
    return handler(value)

def my_handler(value: str) -> int:
    return len(value)

result = process("hello", my_handler)  # Returns 5

# Optional callback
def operation(callback: Optional[Callable[[], None]] = None) -> None:
    if callback:
        callback()
```

## Type Aliases

```python
from typing import Dict, List, Tuple

# Create meaningful type aliases
UserId = int
UserData = Dict[str, any]
UserList = List['User']
Coordinates = Tuple[float, float]

def get_user(user_id: UserId) -> UserData:
    return {"id": user_id, "name": "John"}

def plot_points(coords: List[Coordinates]) -> None:
    pass
```

## Casting and Overloads

```python
from typing import cast, overload

def parse_data(data: any) -> str:
    """Parse data safely."""
    # Explicit cast when you know the type
    text = cast(str, data)
    return text.upper()

# Overload: different behavior based on argument type
@overload
def format_value(value: int) -> str:
    ...

@overload
def format_value(value: float) -> str:
    ...

def format_value(value: Union[int, float]) -> str:
    if isinstance(value, int):
        return f"{value:,}"
    return f"{value:.2f}"
```

## Literals and Enums

```python
from typing import Literal
from enum import Enum

# Literal: restrict to specific values
def set_status(status: Literal["active", "inactive", "pending"]) -> None:
    pass

set_status("active")  # OK
set_status("unknown")  # Type checker error

# Enum: better than Literal for complex scenarios
class Status(Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    PENDING = "pending"

def set_status_v2(status: Status) -> None:
    pass

set_status_v2(Status.ACTIVE)  # OK
```

## Self Type

```python
from typing_extensions import Self

class Builder:
    """Fluent builder pattern with proper typing."""

    def __init__(self) -> None:
        self.config: Dict[str, any] = {}

    def set_name(self, name: str) -> Self:
        self.config["name"] = name
        return self

    def set_age(self, age: int) -> Self:
        self.config["age"] = age
        return self

    def build(self) -> Dict[str, any]:
        return self.config

# Chaining works and is type-safe
result = Builder().set_name("John").set_age(30).build()
```

## Forward References

```python
from typing import Optional

class Node:
    """Tree node with forward reference."""

    def __init__(self, value: int) -> None:
        self.value = value
        self.left: Optional['Node'] = None
        self.right: Optional['Node'] = None

    def add_left(self, value: int) -> 'Node':
        self.left = Node(value)
        return self.left
```

## Type Checking Tools

Use mypy for static type checking:

```bash
# Install mypy
pip install mypy

# Check types
mypy your_file.py

# Strict mode
mypy --strict your_file.py
```

Configuration in `mypy.ini`:

```ini
[mypy]
python_version = 3.9
warn_return_any = True
warn_unused_configs = True
disallow_untyped_defs = True
```
