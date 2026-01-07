# Deployment and Production Readiness

## Project Structure for Deployment

```
myproject/
├── src/
│   └── myproject/
│       ├── __init__.py
│       ├── main.py
│       ├── config.py
│       ├── exceptions.py
│       ├── logging_config.py
│       ├── models/
│       │   └── __init__.py
│       ├── services/
│       │   └── __init__.py
│       ├── repositories/
│       │   └── __init__.py
│       └── utils/
│           └── __init__.py
├── tests/
│   ├── __init__.py
│   ├── unit/
│   ├── integration/
│   └── conftest.py
├── scripts/
│   ├── setup.py
│   ├── migrate.py
│   └── seed.py
├── .github/workflows/
│   └── test.yml
├── .env.example
├── .env.local (not committed)
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── pyproject.toml
├── setup.py
├── requirements.txt
├── requirements-dev.txt
├── README.md
└── LICENSE
```

## setup.py Configuration

```python
# setup.py
from setuptools import setup, find_packages

setup(
    name="myproject",
    version="0.1.0",
    description="My Python project",
    author="Your Name",
    author_email="you@example.com",
    url="https://github.com/you/myproject",
    packages=find_packages(where="src"),
    package_dir={"": "src"},
    python_requires=">=3.9",
    install_requires=[
        "pydantic>=2.0",
        "sqlalchemy>=2.0",
        "alembic>=1.13",
        "requests>=2.31",
        "python-dotenv>=1.0",
    ],
    extras_require={
        "dev": [
            "pytest>=7.0",
            "pytest-cov>=4.0",
            "black>=23.0",
            "flake8>=6.0",
            "mypy>=1.0",
            "isort>=5.0",
        ],
    },
)
```

## pyproject.toml (Modern)

```toml
[build-system]
requires = ["setuptools>=65", "wheel"]
build-backend = "setuptools.build_meta"

[project]
name = "myproject"
version = "0.1.0"
description = "My Python project"
requires-python = ">=3.9"
dependencies = [
    "pydantic>=2.0",
    "sqlalchemy>=2.0",
    "requests>=2.31",
]

[project.optional-dependencies]
dev = [
    "pytest>=7.0",
    "black>=23.0",
    "flake8>=6.0",
]

[tool.black]
line-length = 100
target-version = ["py39"]

[tool.isort]
profile = "black"
line_length = 100

[tool.mypy]
python_version = "3.9"
warn_return_any = true
disallow_untyped_defs = true
```

## Docker Configuration

```dockerfile
# Dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application
COPY src/ ./src/

# Run application
CMD ["python", "-m", "myproject.main"]
```

## GitHub Actions CI/CD

```yaml
# .github/workflows/test.yml
name: Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        python-version: ["3.9", "3.10", "3.11"]

    steps:
      - uses: actions/checkout@v3

      - name: Set up Python
        uses: actions/setup-python@v4
        with:
          python-version: ${{ matrix.python-version }}

      - name: Install dependencies
        run: |
          python -m pip install --upgrade pip
          pip install -r requirements-dev.txt

      - name: Lint with flake8
        run: flake8 src tests

      - name: Type check with mypy
        run: mypy src

      - name: Run tests
        run: pytest --cov=src tests/

      - name: Upload coverage
        uses: codecov/codecov-action@v3
```

## Graceful Shutdown

```python
import signal
import sys
import logging

logger = logging.getLogger(__name__)

class Application:
    """Application with graceful shutdown."""

    def __init__(self):
        self.running = True
        self.setup_signal_handlers()

    def setup_signal_handlers(self):
        """Setup signal handlers for graceful shutdown."""
        signal.signal(signal.SIGINT, self._handle_signal)
        signal.signal(signal.SIGTERM, self._handle_signal)

    def _handle_signal(self, signum, frame):
        """Handle shutdown signals."""
        logger.info(f"Received signal {signum}, shutting down...")
        self.running = False
        self.cleanup()
        sys.exit(0)

    def cleanup(self):
        """Cleanup resources."""
        logger.info("Cleaning up resources")
        # Close database connections
        # Close file handles
        # etc.

    def run(self):
        """Run application."""
        while self.running:
            try:
                # Main application logic
                pass
            except Exception as e:
                logger.error(f"Error in main loop: {e}", exc_info=True)
```

## Health Checks

```python
# For FastAPI or similar
from fastapi import FastAPI, Response
import healthchecks

app = FastAPI()

@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "version": "0.1.0",
        "database": check_database(),
    }

def check_database() -> str:
    """Check database connection."""
    try:
        db.execute("SELECT 1")
        return "ok"
    except Exception as e:
        logger.error(f"Database check failed: {e}")
        return "error"
```

## Version Management

```python
# __init__.py
__version__ = "0.1.0"
__author__ = "Your Name"

# Or use importlib.metadata (Python 3.8+)
from importlib.metadata import version

__version__ = version("myproject")
```

## Monitoring and Logging

```python
# Production configuration
import os

if os.getenv("ENVIRONMENT") == "production":
    # Send logs to monitoring service
    # Use structured logging
    # Monitor performance metrics
    # Track errors with Sentry

    import sentry_sdk
    sentry_sdk.init(
        dsn=os.getenv("SENTRY_DSN"),
        environment="production",
        traces_sample_rate=0.1,
    )
```
