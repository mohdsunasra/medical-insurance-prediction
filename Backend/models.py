
from sqlalchemy import (
    Column,
    Integer,
    Float,
    String,
    DateTime
)
from sqlalchemy.sql import func

from database import Base


class Prediction(Base):

    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)

    age = Column(Integer, nullable=False)
    sex = Column(String(10), nullable=False)

    bmi = Column(Float, nullable=False)
    children = Column(Integer, nullable=False)

    smoker = Column(String(5), nullable=False)
    region = Column(String(20), nullable=False)

    predicted_cost = Column(Float, nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
