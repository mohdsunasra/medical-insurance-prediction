
from pydantic import BaseModel, Field, ConfigDict
from typing import Literal
from datetime import datetime


class PredictionRequest(BaseModel):

    age: int = Field(ge=18, le=100)

    sex: Literal["male", "female"]

    bmi: float = Field(gt=0, le=100)

    children: int = Field(ge=0, le=20)

    smoker: Literal["yes", "no"]

    region: Literal[
        "southeast",
        "southwest",
        "northeast",
        "northwest"
    ]


class PredictionResponse(BaseModel):

    id: int
    predicted_cost: float
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class HistoryResponse(BaseModel):

    id: int
    age: int
    sex: str
    bmi: float
    children: int
    smoker: str
    region: str
    predicted_cost: float
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
