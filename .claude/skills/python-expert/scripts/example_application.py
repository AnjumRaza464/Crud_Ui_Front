"""
Example production-ready Python application.

Demonstrates best practices for clean code, error handling, logging, and testing.
"""

import logging
import os
from dataclasses import dataclass, field
from typing import Optional, List
from datetime import datetime

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)


# ============================================================================
# Configuration
# ============================================================================

@dataclass
class AppConfig:
    """Application configuration from environment."""

    db_host: str = os.getenv("DB_HOST", "localhost")
    db_port: int = int(os.getenv("DB_PORT", "5432"))
    db_name: str = os.getenv("DB_NAME", "myapp")
    debug: bool = os.getenv("DEBUG", "false").lower() == "true"

    def __post_init__(self) -> None:
        """Validate configuration."""
        if not self.db_host:
            raise ValueError("DB_HOST is required")


# ============================================================================
# Custom Exceptions
# ============================================================================

class ApplicationError(Exception):
    """Base application exception."""
    pass


class ValidationError(ApplicationError):
    """Raised when validation fails."""
    pass


class NotFoundError(ApplicationError):
    """Raised when resource not found."""
    pass


# ============================================================================
# Data Models
# ============================================================================

@dataclass
class User:
    """User model."""

    id: int
    name: str
    email: str
    created_at: datetime = field(default_factory=datetime.utcnow)

    def __post_init__(self) -> None:
        """Validate user data."""
        if not self.name:
            raise ValidationError("Name is required")
        if "@" not in self.email:
            raise ValidationError(f"Invalid email: {self.email}")


# ============================================================================
# Repository Layer
# ============================================================================

class UserRepository:
    """Repository for user persistence."""

    def __init__(self) -> None:
        """Initialize repository."""
        self._users: dict[int, User] = {}
        self._next_id: int = 1

    def create(self, name: str, email: str) -> User:
        """Create and persist user."""
        logger.debug(f"Creating user: {name} ({email})")

        user = User(id=self._next_id, name=name, email=email)
        self._users[user.id] = user
        self._next_id += 1

        logger.info(f"User created: {user.id} - {name}")
        return user

    def get_by_id(self, user_id: int) -> Optional[User]:
        """Get user by ID."""
        logger.debug(f"Fetching user {user_id}")
        return self._users.get(user_id)

    def get_by_email(self, email: str) -> Optional[User]:
        """Get user by email."""
        for user in self._users.values():
            if user.email == email:
                return user
        return None

    def get_all(self) -> List[User]:
        """Get all users."""
        return list(self._users.values())

    def update(self, user_id: int, name: str = None, email: str = None) -> User:
        """Update user."""
        logger.debug(f"Updating user {user_id}")

        user = self._users.get(user_id)
        if not user:
            raise NotFoundError(f"User {user_id} not found")

        if name:
            user.name = name
        if email:
            user.email = email

        logger.info(f"User {user_id} updated")
        return user

    def delete(self, user_id: int) -> None:
        """Delete user."""
        if user_id not in self._users:
            raise NotFoundError(f"User {user_id} not found")

        del self._users[user_id]
        logger.info(f"User {user_id} deleted")


# ============================================================================
# Service Layer
# ============================================================================

class UserService:
    """Service for user operations."""

    def __init__(self, repository: UserRepository) -> None:
        """Initialize service with repository."""
        self.repository = repository

    def create_user(self, name: str, email: str) -> User:
        """Create new user with validation."""
        logger.info(f"Creating user: {name} ({email})")

        try:
            # Validate input
            if not name or not email:
                raise ValidationError("Name and email required")

            # Check for duplicates
            if self.repository.get_by_email(email):
                raise ValidationError(f"User with email {email} already exists")

            # Create user
            user = self.repository.create(name, email)
            logger.info(f"User created successfully: {user.id}")
            return user

        except ValidationError:
            raise
        except Exception as e:
            logger.error(f"Error creating user: {e}", exc_info=True)
            raise ApplicationError(f"Failed to create user: {e}") from e

    def get_user(self, user_id: int) -> User:
        """Get user by ID."""
        logger.debug(f"Fetching user {user_id}")

        user = self.repository.get_by_id(user_id)
        if not user:
            logger.warning(f"User {user_id} not found")
            raise NotFoundError(f"User {user_id} not found")

        return user

    def get_all_users(self) -> List[User]:
        """Get all users."""
        users = self.repository.get_all()
        logger.info(f"Retrieved {len(users)} users")
        return users

    def delete_user(self, user_id: int) -> None:
        """Delete user."""
        try:
            self.repository.delete(user_id)
            logger.info(f"User {user_id} deleted")
        except NotFoundError:
            raise
        except Exception as e:
            logger.error(f"Error deleting user {user_id}: {e}", exc_info=True)
            raise ApplicationError(f"Failed to delete user: {e}") from e


# ============================================================================
# Main Application
# ============================================================================

class Application:
    """Main application class."""

    def __init__(self, config: AppConfig) -> None:
        """Initialize application."""
        self.config = config
        self.repository = UserRepository()
        self.service = UserService(self.repository)

        logger.info(f"Application initialized (debug={config.debug})")

    def run_demo(self) -> None:
        """Run demonstration."""
        logger.info("Starting demo")

        try:
            # Create users
            user1 = self.service.create_user("John Doe", "john@example.com")
            user2 = self.service.create_user("Jane Smith", "jane@example.com")

            # Retrieve user
            retrieved = self.service.get_user(user1.id)
            logger.info(f"Retrieved user: {retrieved.name}")

            # List all users
            all_users = self.service.get_all_users()
            for user in all_users:
                logger.info(f"  - {user.name} ({user.email})")

            # Handle errors
            try:
                self.service.get_user(999)
            except NotFoundError as e:
                logger.warning(f"Expected error: {e}")

            logger.info("Demo completed successfully")

        except Exception as e:
            logger.error(f"Demo failed: {e}", exc_info=True)
            raise


# ============================================================================
# Entry Point
# ============================================================================

def main() -> None:
    """Main entry point."""
    try:
        config = AppConfig()
        app = Application(config)
        app.run_demo()
    except Exception as e:
        logger.critical(f"Application failed: {e}", exc_info=True)
        raise SystemExit(1)


if __name__ == "__main__":
    main()
