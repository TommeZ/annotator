from fastapi import APIRouter, status

from backend.dependencies import db_dependency
from backend.models.traffic_light import TrafficLight
from backend.schemas.traffic_light import TrafficLightCreate, TrafficLightResponse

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
