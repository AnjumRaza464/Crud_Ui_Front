# Error Handling Best Practices

## Custom Exceptions

```python
class ApplicationError(Exception):
    """Base application exception."""
    pass

class ValidationError(ApplicationError):
    """Raised when validation fails."""
    pass

class NotFoundError(ApplicationError):
    """Raised when resource not found."""
    pass

class ConfigurationError(ApplicationError):
    """Raised when configuration invalid."""
    pass

class ExternalServiceError(ApplicationError):
    """Raised when external service fails."""
    pass

# Usage
def get_user(user_id: int) -> User:
    if user_id <= 0:
        raise ValidationError(f"Invalid user_id: {user_id}")

    user = database.get(user_id)
    if not user:
        raise NotFoundError(f"User {user_id} not found")

    return user
```

## Proper Exception Handling

```python
import logging
from typing import Optional

logger = logging.getLogger(__name__)

# Pattern 1: Catch specific exceptions
def download_file(url: str) -> Optional[bytes]:
    """Download file with proper error handling."""
    try:
        response = requests.get(url, timeout=30)
        response.raise_for_status()  # Raise for bad status codes
        return response.content
    except requests.Timeout as e:
        logger.warning(f"Timeout downloading {url}: {e}")
        return None
    except requests.HTTPError as e:
        logger.error(f"HTTP error downloading {url}: {e}")
        return None
    except requests.RequestException as e:
        logger.error(f"Request error downloading {url}: {e}")
        return None
    except Exception as e:
        logger.critical(f"Unexpected error: {e}", exc_info=True)
        raise

# Pattern 2: Context manager for cleanup
class DatabaseConnection:
    """Database connection with automatic cleanup."""

    def __enter__(self):
        self.conn = self._connect()
        return self.conn

    def __exit__(self, exc_type, exc_val, exc_tb):
        if self.conn:
            self.conn.close()
        if exc_type is not None:
            logger.error(f"Error in database operation: {exc_val}")
        return False  # Re-raise exception

# Usage
try:
    with DatabaseConnection() as conn:
        result = conn.execute("SELECT * FROM users")
except DatabaseError as e:
    logger.error(f"Database error: {e}")

# Pattern 3: Retry with exponential backoff
import time
from functools import wraps

def retry(max_attempts: int = 3, backoff: float = 1.0):
    """Retry decorator with exponential backoff."""
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            attempt = 0
            while attempt < max_attempts:
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    attempt += 1
                    if attempt >= max_attempts:
                        logger.error(f"Failed after {max_attempts} attempts: {e}")
                        raise
                    wait_time = backoff ** attempt
                    logger.warning(f"Attempt {attempt} failed, retrying in {wait_time}s: {e}")
                    time.sleep(wait_time)
        return wrapper
    return decorator

@retry(max_attempts=3, backoff=2)
def call_external_api() -> dict:
    return requests.get("https://api.example.com").json()
```

## Exception Chaining

```python
# Pattern 1: Raise from to preserve context
def process_user_data(data: dict) -> User:
    try:
        user = User(**data)
    except TypeError as e:
        raise ValidationError(f"Invalid user data: {data}") from e

# Pattern 2: Exception context preservation
def parse_config(config_path: str) -> dict:
    try:
        with open(config_path, 'r') as f:
            return json.load(f)
    except FileNotFoundError as e:
        raise ConfigurationError(f"Config file not found: {config_path}") from e
    except json.JSONDecodeError as e:
        raise ConfigurationError(f"Invalid JSON in {config_path}: {e}") from e
```

## Validation Functions

```python
def validate_email(email: str) -> bool:
    """Validate email format."""
    import re
    if not isinstance(email, str):
        raise TypeError("Email must be string")
    if len(email) > 254:
        raise ValueError("Email too long")
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    if not re.match(pattern, email):
        raise ValidationError(f"Invalid email format: {email}")
    return True

def validate_password(password: str, min_length: int = 8) -> bool:
    """Validate password strength."""
    if not isinstance(password, str):
        raise TypeError("Password must be string")
    if len(password) < min_length:
        raise ValidationError(f"Password must be at least {min_length} characters")
    if not any(c.isupper() for c in password):
        raise ValidationError("Password must contain uppercase letter")
    if not any(c.isdigit() for c in password):
        raise ValidationError("Password must contain digit")
    return True

# Usage with error handling
try:
    validate_email("user@example.com")
    validate_password("SecurePass123")
except ValidationError as e:
    logger.error(f"Validation failed: {e}")
```

## Assertion vs Exceptions

```python
# Use assertions only for development/debugging
def process_list(items: list) -> int:
    assert isinstance(items, list), "items must be a list"
    assert len(items) > 0, "items must not be empty"
    return sum(items)

# For validation, use exceptions
def divide(a: float, b: float) -> float:
    """Divide with proper error handling."""
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b
```

## Logging Exceptions

```python
import logging
import traceback

logger = logging.getLogger(__name__)

# Method 1: Using exc_info
try:
    risky_operation()
except Exception as e:
    logger.error(f"Operation failed: {e}", exc_info=True)

# Method 2: Using exception() shortcut
try:
    risky_operation()
except Exception as e:
    logger.exception(f"Operation failed: {e}")

# Method 3: Log stack trace
import traceback
try:
    risky_operation()
except Exception as e:
    logger.error(f"Operation failed: {e}")
    logger.error(traceback.format_exc())
```
