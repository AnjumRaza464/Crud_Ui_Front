# Database Migrations with Alembic

Alembic is the standard migration tool for SQLAlchemy-based projects, including SQLModel.

## Initial Setup

### 1. Install Alembic

```bash
pip install alembic
```

### 2. Initialize Alembic

```bash
alembic init migrations
```

This creates a `migrations/` directory with:
- `env.py` - Environment configuration
- `script.py.mako` - Migration template
- `versions/` - Directory for migration files

### 3. Configure Database Connection

Edit `migrations/env.py` to use your SQLModel engine:

```python
import os
from dotenv import load_dotenv
from sqlmodel import SQLModel, create_engine
from your_app.models import *  # Import all models

load_dotenv()

# Get database URL
sqlalchemy_url = os.getenv("DATABASE_URL")

# Configure target metadata
target_metadata = SQLModel.metadata

def run_migrations_online() -> None:
    """Run migrations with engine."""
    configuration = config.get_section(config.config_ini_section)
    configuration["sqlalchemy.url"] = sqlalchemy_url

    connectable = create_engine(
        sqlalchemy_url,
        echo=False,
    )

    with connectable.connect() as connection:
        context.configure(
            connection=connection, target_metadata=target_metadata
        )

        with context.begin_transaction():
            context.run_migrations()
```

## Creating Migrations

### Automatic Migration Detection

After defining or modifying models, create a migration:

```bash
alembic revision --autogenerate -m "Add user table"
```

Review the generated file in `migrations/versions/`. Alembic might not catch everything, so verify:
- Constraints are correct
- Relationships are properly set up
- Indexes are included

### Manual Migrations

For changes Alembic can't detect automatically:

```bash
alembic revision -m "Add email constraint"
```

Edit the created migration file manually:

```python
def upgrade() -> None:
    op.add_column("user", sa.Column("email", sa.String(), nullable=False))
    op.create_unique_constraint("uq_user_email", "user", ["email"])

def downgrade() -> None:
    op.drop_constraint("uq_user_email", "user", type_="unique")
    op.drop_column("user", "email")
```

## Running Migrations

### Apply Pending Migrations

```bash
alembic upgrade head
```

### View Migration Status

```bash
alembic current
alembic history
```

### Rollback to Previous Version

```bash
alembic downgrade -1
```

Rollback multiple versions:

```bash
alembic downgrade -2  # Go back 2 migrations
alembic downgrade base  # Rollback all
```

## NEON-Specific Considerations

### Connection Pooling

NEON has connection limits. Configure pooling in your engine:

```python
from sqlalchemy.pool import NullPool

engine = create_engine(
    os.getenv("DATABASE_URL"),
    echo=False,
    poolclass=NullPool,  # Disable pooling for Neon
)
```

For migrations specifically, disable pooling:

```python
def run_migrations_offline() -> None:
    url = os.getenv("DATABASE_URL")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )
```

### Migration Timeout

NEON may timeout on long operations. Break migrations into smaller chunks:

```bash
# Bad - might timeout
alembic upgrade head

# Better - upgrade one at a time
alembic upgrade +1
alembic upgrade +1
```

## Best Practices

1. **Always review auto-generated migrations** - Alembic might not catch all changes
2. **Test rollbacks** - Ensure `downgrade()` works before deploying
3. **Keep migrations small** - Easier to debug and rollback if issues arise
4. **Use meaningful names** - Use `-m "descriptive message"` for clarity
5. **Don't modify current migration** - Create a new one for changes
6. **Version control migrations** - Commit migration files to git
7. **Run migrations in order** - Never skip versions

## Common Issues

### "Can't locate revision identified by 'X'"

Someone added migrations that weren't run. Run:

```bash
alembic upgrade head
```

### "FAILED: can't start a transaction in migration"

You're running an old version of Alembic. Upgrade:

```bash
pip install --upgrade alembic
```

### Connection pooling errors on NEON

Use `NullPool` as shown in NEON-Specific section above.
