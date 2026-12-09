from database import Base, engine
from fastapi import FastAPI
from routers import websites, users

Base.metadata.create_all(bind=engine)

app = FastAPI()


@app.get("/")
def read_root():
    return {"Hello": "World"}


app.include_router(websites.router)
app.include_router(users.router)
