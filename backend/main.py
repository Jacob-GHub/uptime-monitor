from database import Base, engine
from fastapi import FastAPI
from routers import websites, users
from fastapi.middleware.cors import CORSMiddleware
from middleware import csrf_protection, TRUSTED_ORIGINS

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.middleware("http")(csrf_protection)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[TRUSTED_ORIGINS],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Content-Type"],
)


@app.get("/")
def read_root():
    return {"Hello": "World"}


app.include_router(websites.router)
app.include_router(users.router)
