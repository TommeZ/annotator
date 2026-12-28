from pydantic import BaseModel, ConfigDict


class TrafficLightBase(BaseModel):
    name: str
    status: str


class TrafficLightCreate(TrafficLightBase):
    pass


class TrafficLightResponse(TrafficLightBase):
    id: int

    model_config = ConfigDict(from_attributes=True)
