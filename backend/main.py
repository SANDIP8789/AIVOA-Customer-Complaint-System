from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.connection import engine
from app.database.models import Base

# Existing Complaint Router
from app.api.complaints import router as complaint_router

# NEW AI Router
from app.api.ai import router as ai_router

# Create Database Tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AIVOA AI Complaint Management API",
    version="1.0.0",
    description="AI Powered Customer Complaint Management System using FastAPI, MySQL, Groq and LangGraph"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routers
app.include_router(complaint_router)
app.include_router(ai_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to AIVOA AI Complaint Management System",
        "status": "Running",
        "docs": "/docs"
    }