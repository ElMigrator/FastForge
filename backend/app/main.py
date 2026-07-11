import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import contact

# Create database tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Fastforge API",
    description="Backend API for Fastforge marketing website",
    version="1.0.0"
)

# Configure CORS
CORS_ORIGIN = os.getenv("CORS_ORIGIN", "http://localhost:5173")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[CORS_ORIGIN],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(contact.router)

@app.get("/api/health")
def health_check():
    """Health check endpoint for container orchestration."""
    return {"status": "healthy", "service": "fastforge-api"}

@app.get("/")
def root():
    """Root endpoint."""
    return {"message": "Fastforge API - Use /docs for API documentation"}
