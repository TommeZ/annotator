from fastapi import FastAPI
from backend.routers import traffic_lights
from backend.database import Base, engine

app = FastAPI()

Base.metadata.create_all(bind=engine)


@app.get("/")
def root():
    return {"message": "Annotator API"}


app.include_router(traffic_lights.router)
