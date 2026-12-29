from pydantic import BaseModel, ConfigDict
from backend.models.traffic_light import TrafficLightStatus


class TrafficLightBase(BaseModel):
    name: str = "Traffic light"
    status: TrafficLightStatus


class TrafficLightCreate(TrafficLightBase):
    pass


class TrafficLightResponse(TrafficLightBase):
    id: int

    model_config = ConfigDict(from_attributes=True)
