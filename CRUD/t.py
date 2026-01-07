# from fastapi import FastAPI,Depends
# from sqlmodel import SQLModel, Field, create_engine, Session, select
# import os
# from dotenv import load_dotenv
# load_dotenv()

# engine = create_engine(os.getenv("DATABASE_URL"),echo=True)

# app = FastAPI(title="Hello World API")


# class Task(SQLModel, table=True):
#     id: int | None = Field(default=None, primary_key=True)
#     title: str 
#     description: str | None = Field(default=None)

# def get_session():
#     with Session(engine) as session:
#         yield session

# @app.post("/task")
# async def create_task(task: Task, session: Session = Depends(get_session)):

#     """Create a new task"""
#     session.add(task)
#     session.commit()
#     session.refresh(task)
#     return task

# @app.get("/tasks")
# async def read_tasks(session: Session = Depends(get_session)):
#     tasks = session.exec(select(Task)).all()
#     return tasks

# @app.get("/task/{task_id}")
# async def read_task(task_id: int, session: Session = Depends(get_session)):
#     task = session.get(Task, task_id)
#     if not task:
#         return {"error": "Task not found"}
#     return task



# # def create_db_and_tables():
# #     """Create all tables in the database."""
# #     SQLModel.metadata.create_all(engine)

# # create_db_and_tables()