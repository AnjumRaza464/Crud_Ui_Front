.PHONY: help install dev-install lint format type-check test coverage clean run

help:
	@echo "Available commands:"
	@echo "  make install        Install dependencies with uv"
	@echo "  make dev-install    Install dev dependencies with uv"
	
	@echo "  make lint           Run linting (flake8)"
	@echo "  make format         Format code (black, isort)"
	@echo "  make type-check     Check types (mypy)"
	@echo "  make test           Run tests"
	@echo "  make coverage       Generate coverage report"
	@echo "  make clean          Clean up"
	@echo "  make run            Run FastAPI server"
	@echo "  make db-init        Initialize database tables"

install:
	uv pip install -e .

dev-install:
	uv pip install -e ".[dev]"

lint:
	flake8 .

format:
	black .
	isort .

type-check:
	mypy . --ignore-missing-imports

test:
	pytest . -v

coverage:
	pytest . --cov=. --cov-report=html --cov-report=term-missing

clean:
	find . -type d -name __pycache__ -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete
	rm -rf .pytest_cache .mypy_cache .coverage htmlcov

run:
	python main.py

db-init:
	python -c "from database import create_db_and_tables; create_db_and_tables()"
