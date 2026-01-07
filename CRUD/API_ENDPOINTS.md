# Task API Endpoints

Complete CRUD API for managing tasks using FastAPI, SQLModel, and NEON.

## Endpoints Summary

### CREATE - POST
**Endpoint:** `POST /task`
```bash
curl -X POST http://localhost:8000/task \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, eggs, bread"
  }'
```

**Response:**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

---

### READ - GET All
**Endpoint:** `GET /tasks`
```bash
curl http://localhost:8000/tasks
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread"
  },
  {
    "id": 2,
    "title": "Write code",
    "description": null
  }
]
```

---

### READ - GET One
**Endpoint:** `GET /task/{task_id}`
```bash
curl http://localhost:8000/task/1
```

**Response:**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

**Error (404):**
```json
{
  "detail": "Task not found"
}
```

---

### UPDATE - Full Update (PUT)
**Endpoint:** `PUT /task/{task_id}`
Updates the entire task. All fields must be provided.
```bash
curl -X PUT http://localhost:8000/task/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries - Updated",
    "description": "Milk, eggs, bread, cheese"
  }'
```

**Response:**
```json
{
  "id": 1,
  "title": "Buy groceries - Updated",
  "description": "Milk, eggs, bread, cheese"
}
```

---

### UPDATE - Partial Update (PATCH)
**Endpoint:** `PATCH /task/{task_id}`
Updates only the fields you provide. Other fields remain unchanged.
```bash
curl -X PATCH http://localhost:8000/task/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries - Final"
  }'
```

**Response:**
```json
{
  "id": 1,
  "title": "Buy groceries - Final",
  "description": "Milk, eggs, bread, cheese"
}
```

---

### DELETE
**Endpoint:** `DELETE /task/{task_id}`
```bash
curl -X DELETE http://localhost:8000/task/1
```

**Response:**
```json
{
  "message": "Task deleted successfully"
}
```

**Error (404):**
```json
{
  "detail": "Task not found"
}
```

---

## Running the API

1. Start the server:
```bash
uvicorn main:app --reload
```

2. Access the interactive API docs:
- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

## Database Operations

All operations use your NEON database connection via SQLModel:
- Automatic session management with dependency injection
- Transaction handling with commit/rollback
- Type-safe queries with SQLModel

## Error Handling

- **400 Bad Request** - Invalid input data
- **404 Not Found** - Task doesn't exist
- **500 Server Error** - Database connection issues

Check your `.env` file to ensure `DATABASE_URL` points to your NEON instance.
