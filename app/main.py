from fastapi import FastAPI

from fastapi.staticfiles import StaticFiles

from app.db.database import Base
from app.db.database import engine

from app.routes.web import router as web_router

app = FastAPI()

# create tables
Base.metadata.create_all(bind=engine)

# static folder
app.mount(
    "/static",
    StaticFiles(directory="app/static"),
    name="static"
)

# routes
app.include_router(web_router)