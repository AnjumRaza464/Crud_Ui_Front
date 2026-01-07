# PEP 8 Style Guide Summary

## Line Length
- Maximum 79 characters for code
- Maximum 72 characters for docstrings/comments

```python
# Good: Break long lines
result = some_function(argument1, argument2,
                       argument3, argument4)

# Or use continuation
result = (
    some_function(argument1, argument2) +
    another_function(argument3, argument4)
)
```

## Indentation
- Use 4 spaces per indentation level
- Never use tabs

```python
# Good
if condition:
    do_something()
    if nested_condition:
        do_more()

# Bad
if condition:
  do_something()  # Only 2 spaces
	do_more()      # Tab character
```

## Imports
- Imports on separate lines
- Organized: standard library, third-party, local
- Alphabetically sorted within groups

```python
# Good
import os
import sys
from datetime import datetime

import requests

from myproject import config
from myproject.utils import helper

# Bad
import os, sys
from myproject import config, utils
```

## Whitespace
- Two blank lines between top-level functions/classes
- One blank line between methods
- Spaces around operators

```python
# Good
class MyClass:
    """Class docstring."""

    def method1(self) -> None:
        """Method docstring."""
        x = 1 + 2
        return x

    def method2(self) -> None:
        """Another method."""
        pass


def function1() -> None:
    """Top-level function."""
    pass


def function2() -> None:
    """Another function."""
    pass

# Bad
class MyClass:
    def method1(self):
        x=1+2
        return x
    def method2(self):
        pass
def function1():
    pass
```

## Naming Conventions

```python
# Classes: PascalCase
class MyClass:
    pass

# Functions/methods: snake_case
def my_function() -> None:
    pass

# Constants: UPPER_CASE
MAXIMUM_ATTEMPTS = 3

# Private: Leading underscore
def _private_function() -> None:
    pass

# Protected: Single leading underscore
def _internal_method(self) -> None:
    pass

# Avoid: double leading/trailing underscores (reserved)
# Except for dunder methods: __init__, __str__, etc.
```

## Comments
- Comments should explain why, not what
- Inline comments sparingly
- Docstrings for public functions/classes

```python
# Good
def calculate_discount(amount: float, percentage: float) -> float:
    """Calculate discounted price.

    Args:
        amount: Original amount
        percentage: Discount percentage (0-100)

    Returns:
        Discounted amount
    """
    # Account for sales tax
    return amount * (1 - percentage / 100)

# Bad
def calculate_discount(amount, percentage):
    # Return discounted amount
    return amount * (1 - percentage / 100)  # Multiply by discount factor
```

## Blank Lines
- Two blank lines before class/function definitions at module level
- One blank line between method definitions
- Extra blank lines sparingly inside functions

```python
class UserService:
    """Manages users."""

    def create(self, name: str) -> None:
        """Create user."""
        logger.info(f"Creating {name}")

        try:
            # Do work
            pass
        except Exception as e:
            logger.error(f"Error: {e}")

    def delete(self, user_id: int) -> None:
        """Delete user."""
        pass
```

## String Quotes
- Use consistent quotes (either single or double)
- Use """ for docstrings

```python
# Good
name = "John"
message = 'Hello'

def my_function() -> None:
    """Docstring uses triple double quotes."""
    pass

# Bad
name = "John"
message = "Hello"  # Inconsistent

def my_function():
    """Docstring uses triple double quotes"""
    pass
```

## Boolean Comparisons

```python
# Good
if is_valid:
    pass

if not is_valid:
    pass

if condition is None:
    pass

if value == 0:
    pass

# Bad
if is_valid == True:
    pass

if is_valid is True:
    pass

if condition is not None:
    pass  # Use: if condition:
```

## Context Managers
- Use with statement for resources

```python
# Good
with open('file.txt') as f:
    content = f.read()

# Bad
f = open('file.txt')
content = f.read()
f.close()
```

## Exception Handling
- Catch specific exceptions
- Never bare except

```python
# Good
try:
    result = risky_operation()
except ValueError as e:
    logger.error(f"Invalid value: {e}")
except TimeoutError as e:
    logger.warning(f"Timeout: {e}")

# Bad
try:
    result = risky_operation()
except:
    pass
```

## Type Hints
- Use type hints for clarity
- Use modern syntax (Python 3.9+)

```python
# Good
from typing import Optional, List

def process_items(items: List[str]) -> Optional[str]:
    if not items:
        return None
    return items[0]

# Older syntax (still valid)
from typing import List, Optional

def process_items(items: List[str]) -> Optional[str]:
    pass
```

## Use a Formatter
- Run `black` to auto-format code
- Configure in `pyproject.toml` or `setup.cfg`

```bash
pip install black
black src tests
```

Configuration:

```toml
# pyproject.toml
[tool.black]
line-length = 100
target-version = ["py39"]
```
