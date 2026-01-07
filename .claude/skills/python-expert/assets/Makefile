.PHONY: help install install-dev lint format type-check test coverage clean run

help:
	@echo "Available commands:"
	@echo "  make install        Install dependencies"
	@echo "  make install-dev    Install dev dependencies"
	@echo "  make lint           Run linting (flake8)"
	@echo "  make format         Format code (black, isort)"
	@echo "  make type-check     Check types (mypy)"
	@echo "  make test           Run tests"
	@echo "  make coverage       Generate coverage report"
	@echo "  make clean          Clean up"
	@echo "  make run            Run application"

install:
	pip install -r requirements.txt

install-dev:
	pip install -r requirements.txt
	pip install -r requirements-dev.txt

lint:
	flake8 src tests

format:
	black src tests
	isort src tests

type-check:
	mypy src

test:
	pytest tests/ -v

coverage:
	pytest tests/ --cov=src --cov-report=html --cov-report=term-missing

clean:
	find . -type d -name __pycache__ -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete
	rm -rf .pytest_cache .mypy_cache .coverage htmlcov

run:
	python -m src.main
