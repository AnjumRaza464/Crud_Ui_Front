# Security Best Practices

## Environment Variables and Secrets

```python
# config.py - Never hardcode secrets
import os
from pathlib import Path
from dotenv import load_dotenv

# Load .env file
env_file = Path(__file__).parent.parent / ".env"
load_dotenv(env_file)

class Config:
    """Configuration from environment."""

    # Database
    DB_HOST = os.getenv("DB_HOST", "localhost")
    DB_PORT = int(os.getenv("DB_PORT", 5432))
    DB_PASSWORD = os.getenv("DB_PASSWORD")  # Required, no default

    # API Keys
    API_KEY = os.getenv("API_KEY")
    SECRET_KEY = os.getenv("SECRET_KEY")

    # Features
    DEBUG = os.getenv("DEBUG", "false").lower() == "true"
    ENVIRONMENT = os.getenv("ENVIRONMENT", "development")

    def __post_init__(self):
        """Validate required secrets."""
        if self.ENVIRONMENT == "production":
            required = ["DB_PASSWORD", "API_KEY", "SECRET_KEY"]
            for key in required:
                if not getattr(self, key):
                    raise ValueError(f"{key} required in production")

# .env.example (checked in, no secrets)
# DB_HOST=localhost
# DB_PORT=5432
# DB_PASSWORD=<set in .env.local>
# API_KEY=<set in .env.local>
```

## Input Validation and Sanitization

```python
from typing import Any
import re

def validate_username(username: str) -> str:
    """Validate and sanitize username."""
    if not isinstance(username, str):
        raise TypeError("Username must be string")

    # Check length
    if len(username) < 3 or len(username) > 50:
        raise ValueError("Username must be 3-50 characters")

    # Check allowed characters
    if not re.match(r"^[a-zA-Z0-9_-]+$", username):
        raise ValueError("Username contains invalid characters")

    return username.strip()

def validate_integer(value: Any, min_val: int = 0, max_val: int = 1000) -> int:
    """Validate and convert integer."""
    try:
        num = int(value)
    except (ValueError, TypeError):
        raise ValueError(f"Invalid integer: {value}")

    if not min_val <= num <= max_val:
        raise ValueError(f"Value must be between {min_val} and {max_val}")

    return num

def sanitize_sql(query: str) -> str:
    """Never concatenate SQL - use parameterized queries."""
    # BAD:
    # query = f"SELECT * FROM users WHERE id = {user_id}"

    # GOOD:
    # cursor.execute("SELECT * FROM users WHERE id = %s", (user_id,))
    pass
```

## Password Security

```python
import hashlib
import secrets
from argon2 import PasswordHasher

# Use bcrypt or argon2, never plain MD5/SHA1
hasher = PasswordHasher()

def hash_password(password: str) -> str:
    """Hash password securely."""
    if len(password) < 8:
        raise ValueError("Password must be at least 8 characters")

    return hasher.hash(password)

def verify_password(password: str, hashed: str) -> bool:
    """Verify password against hash."""
    try:
        hasher.verify(hashed, password)
        return True
    except Exception:
        return False

def generate_token(length: int = 32) -> str:
    """Generate secure random token."""
    return secrets.token_urlsafe(length)
```

## SQL Injection Prevention

```python
import sqlite3

# BAD - Never do this
def get_user_bad(user_id):
    query = f"SELECT * FROM users WHERE id = {user_id}"
    # Vulnerable to SQL injection
    return db.execute(query)

# GOOD - Use parameterized queries
def get_user(user_id: int):
    query = "SELECT * FROM users WHERE id = ?"
    return db.execute(query, (user_id,))

# ORM example (SQLAlchemy)
from sqlalchemy import select

def get_user_orm(user_id: int):
    stmt = select(User).where(User.id == user_id)
    return session.execute(stmt).scalar_one_or_none()
```

## API Security

```python
from fastapi import FastAPI, Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthCredentials
import jwt
from datetime import datetime, timedelta

app = FastAPI()
security = HTTPBearer()

SECRET_KEY = os.getenv("SECRET_KEY")

def verify_token(credentials: HTTPAuthCredentials = Depends(security)) -> dict:
    """Verify JWT token."""
    try:
        payload = jwt.decode(
            credentials.credentials,
            SECRET_KEY,
            algorithms=["HS256"]
        )
        return payload
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

@app.get("/protected")
def protected_route(token: dict = Depends(verify_token)):
    """Protected route requires valid token."""
    return {"message": f"Hello {token['sub']}"}

# Generate token
def create_token(user_id: int) -> str:
    payload = {
        "sub": user_id,
        "exp": datetime.utcnow() + timedelta(hours=24),
        "iat": datetime.utcnow(),
    }
    return jwt.encode(payload, SECRET_KEY, algorithm="HS256")
```

## HTTPS and Transport Security

```python
# Always use HTTPS in production
import os

if os.getenv("ENVIRONMENT") == "production":
    # Enforce HTTPS
    # Use HSTS headers
    # Set secure cookies
    SECURE_SSL_REDIRECT = True
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    SECURE_BROWSER_XSS_FILTER = True
    SECURE_CONTENT_SECURITY_POLICY = {
        "default-src": ("'self'",),
        "script-src": ("'self'", "trusted-cdn.com"),
    }
```

## Dependency Security

```bash
# Regularly check dependencies for vulnerabilities
pip install safety
safety check

# Keep dependencies updated
pip list --outdated
pip install --upgrade package-name

# Use lock file for reproducibility
pip freeze > requirements.lock
```
