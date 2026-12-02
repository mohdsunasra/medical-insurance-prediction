# Medical Insurance Cost Prediction

A full-stack Machine Learning application that predicts medical insurance costs based on user information.

## Tech Stack

- **Frontend:** React, Vite
- **Backend:** Python, FastAPI
- **Database:** PostgreSQL (Neon)
- **Machine Learning:** Scikit-learn, Pandas, NumPy
- **Model Persistence:** Joblib

## Features

- Predict medical insurance costs.
- Store prediction history in PostgreSQL.
- REST API using FastAPI.
- Interactive React frontend.
- Machine Learning model integration.

## Project Structure

- `Backend/` – FastAPI application, database integration and ML prediction.
- `Frontend/` – React application.
- `Backend/ml/` – Trained model and preprocessing artifacts.

## Setup Instructions

### Backend

```bash
cd Backend
python -m venv venv
```

Activate the environment and install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file using `.env.example` and configure your PostgreSQL connection.

Start the backend:

```bash
uvicorn main:app --reload
```

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

## API Documentation

Once the backend is running:

`http://127.0.0.1:8000/docs`

## Author

Medical Insurance Cost Prediction Project
