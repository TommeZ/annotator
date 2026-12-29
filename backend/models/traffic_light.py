from sqlalchemy import Column, Integer, String
from backend.database import Base
from enum import Enum
from sqlalchemy import Enum as SQLAlchemyEnum


class TrafficLightStatus(str, Enum):
    RED = "red"
    YELLOW = "yellow"
    GREEN = "green"


class TrafficLight(Base):
    __tablename__ = "traffic_lights"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False, server_default="Traffic light")
    status = Column(SQLAlchemyEnum(TrafficLightStatus), nullable=False)
