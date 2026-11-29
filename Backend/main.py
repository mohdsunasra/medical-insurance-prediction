
from contextlib import asynccontextmanager

from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy.orm import Session

from database import engine, get_db, Base
from models import Prediction
from schemas import (
    PredictionRequest,
    PredictionResponse,
    HistoryResponse
)

from ml.predict import predict_insurance


# Create database tables
@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="Medical Insurance Prediction API",
    description="Predict medical insurance costs using Machine Learning",
    version="1.0.0",
    lifespan=lifespan
)


# Allow requests from React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =====================================
# HEALTH CHECK
# =====================================

@app.get("/health")
def health_check():

    return {
        "status": "running",
        "message": "Insurance Prediction API is working"
    }


# =====================================
# PREDICT INSURANCE COST
# =====================================

@app.post(
    "/predict",
    response_model=PredictionResponse
)
def predict(
    request: PredictionRequest,
    db: Session = Depends(get_db)
):

    try:

        input_data = request.model_dump()

        predicted_cost = predict_insurance(input_data)

        # Save prediction to PostgreSQL
        new_prediction = Prediction(
            **input_data,
            predicted_cost=predicted_cost
        )

        db.add(new_prediction)
        db.commit()
        db.refresh(new_prediction)

        return new_prediction

    except Exception as error:

        db.rollback()

        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(error)}"
        )


# =====================================
# GET PREDICTION HISTORY
# =====================================

@app.get(
    "/history",
    response_model=list[HistoryResponse]
)
def get_history(
    db: Session = Depends(get_db)
):

    records = (
        db.query(Prediction)
        .order_by(Prediction.created_at.desc())
        .limit(100)
        .all()
    )

    return records
