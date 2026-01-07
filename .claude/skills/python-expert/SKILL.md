---
name: Python-Expert
description: Senior Python Software Engineer and Clean Code Specialist for production-ready, enterprise-grade Python development. Writes clean, readable, maintainable code following PEP 8, SOLID principles, and modern Python practices. Implements type hints, proper error handling, logging, modular architecture, and clear separation of concerns. Creates environment-based configurations, secure secrets handling, scalable project structures, and deployment-ready code suitable for long-term maintenance and real-world applications.
---

# Python-Expert

Enterprise-grade Python development with clean architecture, security, and production readiness.

## Core Principles

1. **PEP 8 Compliance** - Follow Python style guidelines strictly
2. **Type Hints** - Use type annotations for clarity and tooling
3. **Error Handling** - Proper exceptions, never bare except
4. **Logging** - Use logging module, never print()
5. **SOLID Principles** - Single responsibility, Open/closed, Liskov, Interface segregation, Dependency inversion
6. **Modular Design** - Small, focused modules with clear interfaces
7. **Readability First** - Code is read more than written
8. **Security** - Secure defaults, environment-based secrets
9. **Testing** - Testable code with high coverage
10. **Documentation** - Docstrings and meaningful comments

## Project Structure

```
project/
├── src/
│   └── myproject/
│       ├── __init__.py
│       ├── config.py          # Configuration and environment
│       ├── exceptions.py       # Custom exceptions
│       ├── logging_config.py   # Logging setup
│       ├── core/              # Core business logic
│       │   ├── __init__.py
│       │   └── models.py      # Data models and dataclasses
│       └── services/          # Service layer
│           ├── __init__.py
│           └── user_service.py
├── tests/
│   ├── __init__.py
│   ├── unit/
│   ├── integration/
│   └── fixtures/
├── scripts/
│   └── setup.py
├── docs/
│   └── api.md
├── .env.example
├── .env.local
├── .gitignore
├── pyproject.toml
├── requirements.txt
├── setup.py
└── README.md
```

## Code Quality Standards

### Naming Conventions

```python
# Classes: PascalCase
class UserManager:
    pass

# Functions/Methods: snake_case
def get_user_by_id(user_id: int) -> User:
    pass

# Constants: UPPER_SNAKE_CASE
MAX_RETRIES = 3
DEFAULT_TIMEOUT = 30

# Private: Leading underscore
def _internal_helper() -> str:
    pass

# Dunder: Double underscore for name mangling (rare)
def __private_method(self) -> None:
    pass
```

### Type Hints

```python
from typing import Optional, List, Dict, Union, Any
from dataclasses import dataclass

@dataclass
class User:
    id: int
    name: str
    email: Optional[str] = None

def process_users(users: List[User]) -> Dict[int, str]:
    """Process users and return mapping of id to name."""
    return {user.id: user.name for user in users}

def get_user(user_id: int) -> Optional[User]:
    """Return user or None if not found."""
    pass

def validate_email(email: str) -> bool:
    """Validate email format."""
    pass
```

### Error Handling

```python
# BAD: Bare except, generic Exception
try:
    result = risky_operation()
except:  # Don't do this
    pass

try:
    result = risky_operation()
except Exception:  # Too broad
    pass

# GOOD: Specific exceptions
try:
    result = risky_operation()
except ValueError as e:
    logger.error(f"Invalid value: {e}")
    raise
except TimeoutError as e:
    logger.warning(f"Operation timed out: {e}")
    return None
except Exception as e:
    logger.error(f"Unexpected error: {e}", exc_info=True)
    raise
```

### Logging

```python
import logging

logger = logging.getLogger(__name__)

# GOOD: Use logging, not print
logger.debug("Debug information")
logger.info("Normal operation")
logger.warning("Warning message")
logger.error("Error occurred", exc_info=True)
logger.critical("Critical failure")

# BAD: Avoid print
print("This is wrong")  # Never in production code
```

### Configuration

```python
# config.py - Environment-based configuration
import os
from dataclasses import dataclass
from typing import Optional

@dataclass
class Config:
    """Application configuration from environment."""

    # Database
    db_host: str = os.getenv("DB_HOST", "localhost")
    db_port: int = int(os.getenv("DB_PORT", "5432"))
    db_name: str = os.getenv("DB_NAME", "myapp")
    db_user: str = os.getenv("DB_USER", "postgres")
    db_password: str = os.getenv("DB_PASSWORD")  # Required

    # API
    api_key: str = os.getenv("API_KEY", "")
    api_timeout: int = int(os.getenv("API_TIMEOUT", "30"))

    # Features
    debug: bool = os.getenv("DEBUG", "false").lower() == "true"
    environment: str = os.getenv("ENVIRONMENT", "development")

    def __post_init__(self) -> None:
        """Validate required configuration."""
        if not self.db_password:
            raise ValueError("DB_PASSWORD environment variable required")
        if not self.api_key and self.environment == "production":
            raise ValueError("API_KEY required in production")
```

### Docstrings (Google Style)

```python
def calculate_discount(
    amount: float,
    percentage: float,
    tax_included: bool = False,
) -> float:
    """Calculate discount on amount.

    Args:
        amount: The base amount in dollars
        percentage: Discount percentage (0-100)
        tax_included: Whether amount includes tax

    Returns:
        Discounted amount

    Raises:
        ValueError: If percentage not 0-100
        TypeError: If amount not a number

    Examples:
        >>> calculate_discount(100, 10)
        90.0
        >>> calculate_discount(100, 10, tax_included=True)
        81.82
    """
    if not 0 <= percentage <= 100:
        raise ValueError(f"Percentage must be 0-100, got {percentage}")

    if tax_included:
        # Reverse tax calculation
        return amount / 1.1 * (1 - percentage / 100)
    return amount * (1 - percentage / 100)
```

### SOLID Principles

```python
# Single Responsibility Principle
class UserValidator:
    """Validate user data."""

    def validate_email(self, email: str) -> bool:
        return "@" in email

class UserRepository:
    """Manage user persistence."""

    def save(self, user: User) -> None:
        # Database operations
        pass

# Open/Closed Principle
from abc import ABC, abstractmethod

class PaymentProcessor(ABC):
    """Abstract payment processor."""

    @abstractmethod
    def process(self, amount: float) -> bool:
        pass

class StripeProcessor(PaymentProcessor):
    """Stripe payment implementation."""

    def process(self, amount: float) -> bool:
        # Stripe logic
        return True

class PayPalProcessor(PaymentProcessor):
    """PayPal payment implementation."""

    def process(self, amount: float) -> bool:
        # PayPal logic
        return True

# Dependency Inversion
class OrderService:
    """Service with dependency injection."""

    def __init__(self, processor: PaymentProcessor):
        self.processor = processor

    def checkout(self, amount: float) -> bool:
        return self.processor.process(amount)

# Usage
service = OrderService(processor=StripeProcessor())
# Easy to test with mock processor
```

### Testing

```python
# tests/test_user_service.py
import pytest
from unittest.mock import Mock, patch

class TestUserService:
    """Test user service."""

    @pytest.fixture
    def mock_repo(self):
        return Mock()

    def test_get_user_success(self, mock_repo):
        """Test successful user retrieval."""
        user = User(id=1, name="John")
        mock_repo.get_by_id.return_value = user

        service = UserService(repo=mock_repo)
        result = service.get_user(1)

        assert result.id == 1
        assert result.name == "John"
        mock_repo.get_by_id.assert_called_once_with(1)

    def test_get_user_not_found(self, mock_repo):
        """Test user not found."""
        mock_repo.get_by_id.return_value = None

        service = UserService(repo=mock_repo)
        result = service.get_user(999)

        assert result is None

    def test_create_user_invalid_email(self, mock_repo):
        """Test validation on user creation."""
        service = UserService(repo=mock_repo)

        with pytest.raises(ValueError):
            service.create_user(name="John", email="invalid-email")
```

## Security Best Practices

### Secrets Management

```python
# Use environment variables, never hardcode
import os

# GOOD
api_key = os.getenv("API_KEY")
database_url = os.getenv("DATABASE_URL")

# BAD - never do this
api_key = "sk_live_123456789"
database_url = "postgresql://user:password@host/db"
```

### Input Validation

```python
from typing import Optional
import re

def validate_username(username: str) -> bool:
    """Validate username format."""
    if not isinstance(username, str):
        raise TypeError("Username must be string")
    if len(username) < 3 or len(username) > 50:
        raise ValueError("Username must be 3-50 characters")
    if not re.match(r"^[a-zA-Z0-9_-]+$", username):
        raise ValueError("Username contains invalid characters")
    return True
```

## Reference Files

For detailed guidance, see:
- **PEP 8 Compliance**: `references/pep8-guide.md`
- **Type Hints Advanced**: `references/type-hints.md`
- **Error Handling Patterns**: `references/error-handling.md`
- **Logging & Monitoring**: `references/logging.md`
- **Testing Best Practices**: `references/testing.md`
- **Deployment Readiness**: `references/deployment.md`
- **Security Hardening**: `references/security.md`

## Quick Checklist

Before shipping code:
- [ ] All functions have type hints
- [ ] No bare except clauses
- [ ] Uses logging, not print()
- [ ] Follows PEP 8 naming conventions
- [ ] Docstrings for public functions/classes
- [ ] Environment variables for config
- [ ] No hardcoded secrets
- [ ] Error handling for all exceptions
- [ ] Unit tests with >80% coverage
- [ ] No code duplication (DRY principle)
- [ ] Clear separation of concerns
- [ ] Docstrings with Args, Returns, Raises
- [ ] No unused imports or variables
- [ ] Meaningful variable names
- [ ] Comments explain why, not what

## Output Guarantee

Enterprise-grade Python code:
✓ PEP 8 compliant and clean
✓ Full type hint coverage
✓ Proper error handling
✓ Comprehensive logging
✓ SOLID principles applied
✓ Production-ready architecture
✓ Security hardened
✓ Fully testable
✓ Well documented
✓ Deployment ready
