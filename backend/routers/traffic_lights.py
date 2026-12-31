from fastapi import APIRouter, HTTPException, status
from sqlalchemy import func, select

from backend.dependencies import db_dependency
from backend.models.traffic_light import TrafficLight
from backend.schemas.traffic_light import TrafficLightCreate, TrafficLightResponse
from backend.utils.decorators import log_execution_time

router = APIRouter(prefix="/traffic-lights", tags=["Traffic Lights"])


@router.post(
    "/", response_model=TrafficLightResponse, status_code=status.HTTP_201_CREATED
)
def create_traffic_light(db: db_dependency, traffic_light: TrafficLightCreate):
    db_traffic_light = TrafficLight(
        name=traffic_light.name, status=traffic_light.status
    )
    db.add(db_traffic_light)
    db.commit()
    db.refresh(db_traffic_light)
    return db_traffic_light


# @router.get("/count", response_model=int)
# def get_traffic_light_count(db: db_dependency):
#     return db.scalar(select(func.count()).select_from(TrafficLight))


@router.get("/", response_model=list[TrafficLightResponse])
@log_execution_time
def get_traffic_lights(db: db_dependency):
    return db.scalars(select(TrafficLight)).all()


@router.get("/{traffic_light_id}", response_model=TrafficLightResponse)
def get_traffic_light(traffic_light_id: int, db: db_dependency):
    traffic_light = db.get(TrafficLight, traffic_light_id)
    if traffic_light is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Traffic light not found"
        )
    return traffic_light


@router.delete("/{traffic_light_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_traffic_light(traffic_light_id: int, db: db_dependency):
    traffic_light = db.get(TrafficLight, traffic_light_id)
    if traffic_light is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Traffic light not found"
        )
    db.delete(traffic_light)
    db.commit()
