# Testing Best Practices

## Unit Testing

```python
# tests/unit/test_user_service.py
import pytest
from unittest.mock import Mock, patch, call
from src.services import UserService
from src.exceptions import ValidationError, NotFoundError

class TestUserService:
    """Test user service."""

    @pytest.fixture
    def mock_repository(self):
        """Mock repository."""
        return Mock()

    @pytest.fixture
    def service(self, mock_repository):
        """Create service with mock repository."""
        return UserService(repository=mock_repository)

    def test_get_user_success(self, service, mock_repository):
        """Test successful user retrieval."""
        user = Mock(id=1, name="John")
        mock_repository.get.return_value = user

        result = service.get_user(1)

        assert result.id == 1
        mock_repository.get.assert_called_once_with(1)

    def test_get_user_not_found(self, service, mock_repository):
        """Test user not found."""
        mock_repository.get.return_value = None

        with pytest.raises(NotFoundError):
            service.get_user(999)

    def test_create_user_invalid_email(self, service):
        """Test validation on creation."""
        with pytest.raises(ValidationError):
            service.create_user("John", "invalid-email")

    def test_create_user_duplicate(self, service, mock_repository):
        """Test duplicate user."""
        mock_repository.exists.return_value = True

        with pytest.raises(ValidationError):
            service.create_user("John", "john@example.com")
```

## Fixtures and Factories

```python
# tests/fixtures.py
import pytest
from dataclasses import dataclass

@dataclass
class UserFactory:
    """Factory for creating test users."""

    @staticmethod
    def create(id: int = 1, name: str = "John", email: str = "john@example.com"):
        """Create test user."""
        return User(id=id, name=name, email=email)

@pytest.fixture
def user():
    """Sample user."""
    return UserFactory.create()

@pytest.fixture
def users():
    """Multiple users."""
    return [
        UserFactory.create(id=1, name="John"),
        UserFactory.create(id=2, name="Jane"),
        UserFactory.create(id=3, name="Bob"),
    ]

@pytest.fixture
def mock_db():
    """Mock database."""
    mock = Mock()
    mock.query.return_value = []
    mock.save.return_value = True
    return mock
```

## Parametrized Tests

```python
import pytest

class TestValidation:
    """Test validation."""

    @pytest.mark.parametrize("email,valid", [
        ("john@example.com", True),
        ("jane.doe@company.co.uk", True),
        ("invalid-email", False),
        ("@example.com", False),
        ("user@", False),
    ])
    def test_email_validation(self, email, valid):
        """Test email validation with multiple inputs."""
        result = validate_email(email)
        assert result == valid

    @pytest.mark.parametrize("password,valid", [
        ("SecurePass123", True),
        ("weak", False),
        ("NoDigits!", False),
        ("noupppercase123", False),
    ])
    def test_password_validation(self, password, valid):
        """Test password validation."""
        result = validate_password(password)
        assert result == valid
```

## Integration Testing

```python
# tests/integration/test_database.py
import pytest
from src.database import Database

@pytest.fixture
def db():
    """Create test database."""
    db = Database("sqlite:///:memory:")
    db.init()
    yield db
    db.close()

class TestDatabaseIntegration:
    """Integration tests with real database."""

    def test_create_and_retrieve_user(self, db):
        """Test creating and retrieving user."""
        db.create_user(name="John", email="john@example.com")
        user = db.get_user(email="john@example.com")
        assert user.name == "John"

    def test_transaction_rollback(self, db):
        """Test transaction rollback."""
        try:
            with db.transaction():
                db.create_user(name="John", email="john@example.com")
                raise Exception("Simulate error")
        except Exception:
            pass

        user = db.get_user(email="john@example.com")
        assert user is None
```

## Mocking Best Practices

```python
from unittest.mock import Mock, MagicMock, patch

def test_api_call():
    """Test with mocked API."""
    with patch("requests.get") as mock_get:
        mock_response = Mock()
        mock_response.status_code = 200
        mock_response.json.return_value = {"id": 1, "name": "John"}
        mock_get.return_value = mock_response

        result = get_user_from_api(1)

        assert result["name"] == "John"
        mock_get.assert_called_once_with("https://api.example.com/users/1")

def test_file_operations():
    """Test file operations without touching filesystem."""
    with patch("builtins.open", create=True) as mock_open:
        mock_open.return_value.__enter__.return_value.read.return_value = "file content"

        result = read_file("/path/to/file.txt")

        assert result == "file content"
        mock_open.assert_called_once_with("/path/to/file.txt", "r")
```

## Pytest Configuration

```ini
# pytest.ini
[pytest]
minversion = 7.0
testpaths = tests
python_files = test_*.py
python_classes = Test*
python_functions = test_*
addopts =
    -v
    --strict-markers
    --tb=short
    --cov=src
    --cov-report=html
    --cov-report=term-missing
markers =
    slow: marks tests as slow
    integration: marks tests as integration tests
```

## Test Coverage

```bash
# Run tests with coverage
pytest --cov=src --cov-report=html

# Run only fast tests
pytest -m "not slow"

# Run specific test
pytest tests/unit/test_user_service.py::TestUserService::test_get_user_success
```
