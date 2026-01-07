from fastapi import FastAPI, Depends, HTTPException
from sqlmodel import SQLModel, Field, create_engine, Session, select
import os
from dotenv import load_dotenv
load_dotenv()

engine = create_engine(os.getenv("DATABASE_URL"),echo=True)

app = FastAPI(title="Hello World API")


class Task(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    title: str 
    description: str | None = Field(default=None)

def get_session():
    with Session(engine) as session:
        yield session

@app.post("/task")
async def create_task(task: Task, session: Session = Depends(get_session)):

    """Create a new task"""
    session.add(task)
    session.commit()
    session.refresh(task)
    return task

@app.get("/tasks")
async def read_tasks(session: Session = Depends(get_session)):
    tasks = session.exec(select(Task)).all()
    return tasks

@app.get("/task/{task_id}")
async def read_task(task_id: int, session: Session = Depends(get_session)):
    """Get a specific task by ID"""
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task

@app.put("/task/{task_id}")
async def update_task(task_id: int, task_update: Task, session: Session = Depends(get_session)):
    """Update entire task (PUT)"""
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    task.title = task_update.title
    task.description = task_update.description

    session.add(task)
    session.commit()
    session.refresh(task)
    return task

@app.patch("/task/{task_id}")
async def partial_update_task(task_id: int, task_data: dict, session: Session = Depends(get_session)):
    """Partially update task (PATCH)"""
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    # Only update fields that are provided
    for key, value in task_data.items():
        if hasattr(task, key) and value is not None:
            setattr(task, key, value)

    session.add(task)
    session.commit()
    session.refresh(task)
    return task

@app.delete("/task/{task_id}")
async def delete_task(task_id: int, session: Session = Depends(get_session)):
    """Delete a task"""
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    session.delete(task)
    session.commit()
    return {"message": "Task deleted successfully"}



# def create_db_and_tables():
#     """Create all tables in the database."""
#     SQLModel.metadata.create_all(engine)

# create_db_and_tables()