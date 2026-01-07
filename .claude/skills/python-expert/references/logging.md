# Logging and Monitoring

## Logging Configuration

```python
# logging_config.py
import logging
import logging.config
import os
from pathlib import Path

LOGS_DIR = Path("logs")
LOGS_DIR.mkdir(exist_ok=True)

LOGGING_CONFIG = {
    "version": 1,
    "disable_existing_loggers": False,
    "formatters": {
        "verbose": {
            "format": "{levelname} {asctime} {name} {funcName}:{lineno} {message}",
            "style": "{",
            "datefmt": "%Y-%m-%d %H:%M:%S",
        },
        "simple": {
            "format": "{levelname} {message}",
            "style": "{",
        },
    },
    "handlers": {
        "console": {
            "class": "logging.StreamHandler",
            "level": "INFO",
            "formatter": "simple",
            "stream": "ext://sys.stdout",
        },
        "file": {
            "class": "logging.handlers.RotatingFileHandler",
            "level": "DEBUG",
            "formatter": "verbose",
            "filename": LOGS_DIR / "app.log",
            "maxBytes": 10485760,  # 10MB
            "backupCount": 5,
        },
        "error_file": {
            "class": "logging.handlers.RotatingFileHandler",
            "level": "ERROR",
            "formatter": "verbose",
            "filename": LOGS_DIR / "error.log",
            "maxBytes": 10485760,
            "backupCount": 3,
        },
    },
    "loggers": {
        "": {  # Root logger
            "level": os.getenv("LOG_LEVEL", "INFO"),
            "handlers": ["console", "file", "error_file"],
        },
        "requests": {
            "level": "WARNING",
            "handlers": ["console", "file"],
        },
    },
}

def setup_logging() -> None:
    """Configure logging."""
    logging.config.dictConfig(LOGGING_CONFIG)
```

## Using Logging

```python
import logging

logger = logging.getLogger(__name__)

class UserService:
    """Service with proper logging."""

    def get_user(self, user_id: int) -> Optional[User]:
        """Get user by ID with logging."""
        logger.debug(f"Fetching user {user_id}")

        try:
            user = self.repository.get(user_id)
            if user:
                logger.info(f"User {user_id} fetched successfully")
                return user
            else:
                logger.warning(f"User {user_id} not found")
                return None
        except Exception as e:
            logger.error(f"Error fetching user {user_id}: {e}", exc_info=True)
            raise

    def create_user(self, name: str, email: str) -> User:
        """Create user with logging."""
        logger.info(f"Creating user: {name} ({email})")

        try:
            if self._user_exists(email):
                logger.warning(f"User with email {email} already exists")
                raise ValidationError(f"Email {email} already in use")

            user = User(name=name, email=email)
            self.repository.save(user)
            logger.info(f"User created: {user.id} - {name}")
            return user
        except ValidationError:
            raise
        except Exception as e:
            logger.error(f"Error creating user {name}: {e}", exc_info=True)
            raise
```

## Structured Logging

```python
import json
from datetime import datetime

class StructuredLogger:
    """Structured logging for JSON output."""

    def __init__(self, name: str) -> None:
        self.logger = logging.getLogger(name)

    def log_event(self, event: str, **kwargs) -> None:
        """Log structured event."""
        log_data = {
            "timestamp": datetime.utcnow().isoformat(),
            "event": event,
            **kwargs,
        }
        self.logger.info(json.dumps(log_data))

    def log_error(self, error: str, exception: Exception = None, **kwargs) -> None:
        """Log structured error."""
        log_data = {
            "timestamp": datetime.utcnow().isoformat(),
            "level": "error",
            "error": error,
            **kwargs,
        }
        if exception:
            log_data["exception"] = str(exception)
            log_data["type"] = type(exception).__name__
        self.logger.error(json.dumps(log_data))

# Usage
logger = StructuredLogger(__name__)
logger.log_event("user_login", user_id=1, ip="192.168.1.1")
logger.log_error("payment_failed", exception=e, user_id=1, amount=99.99)
```

## Context and Request Tracking

```python
import contextvars
import uuid

# Context variables for tracking
request_id_var = contextvars.ContextVar("request_id", default=None)

class RequestIdFilter(logging.Filter):
    """Add request ID to logs."""

    def filter(self, record):
        record.request_id = request_id_var.get() or "N/A"
        return True

# Setup
handler = logging.StreamHandler()
handler.addFilter(RequestIdFilter())
formatter = logging.Formatter(
    "[%(request_id)s] %(levelname)s %(name)s: %(message)s"
)
handler.setFormatter(formatter)

logger = logging.getLogger(__name__)
logger.addHandler(handler)

# Usage
def process_request() -> None:
    """Process request with tracking."""
    request_id = str(uuid.uuid4())
    request_id_var.set(request_id)

    logger.info("Processing request")
    logger.info("Request complete")
```

## Performance Logging

```python
import time
from contextlib import contextmanager
from functools import wraps

@contextmanager
def timer(name: str) -> None:
    """Context manager to time operations."""
    start = time.perf_counter()
    try:
        yield
    finally:
        elapsed = time.perf_counter() - start
        logger.info(f"{name} took {elapsed:.3f}s")

# Usage
with timer("database_query"):
    result = db.query("SELECT * FROM users")

# Or as decorator
def log_performance(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        with timer(f"{func.__name__}"):
            return func(*args, **kwargs)
    return wrapper

@log_performance
def expensive_operation() -> int:
    time.sleep(1)
    return 42
```

## Log Levels

```python
logger.debug("Detailed information for debugging")      # Development
logger.info("General informational message")            # Normal flow
logger.warning("Warning about potential issues")        # Unusual but handled
logger.error("Error occurred, check this")             # Error but recoverable
logger.critical("Critical failure, stop operation")    # Severe problem

# Only debug in development
if os.getenv("DEBUG") == "true":
    logger.debug("This is only for development")
```
