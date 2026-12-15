from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

# from app.core.config import settings
# from app.core.database import init_db
# from app.api.v1.api import api_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize DB and load ML models into memory
    # await init_db()
    # app.state.crop_model = load_crop_recommendation_model()
    # app.state.disease_model = load_disease_detection_model()
    yield
    # Shutdown: Clean up resources
    pass

app = FastAPI(
    title="AgriWise API",
    description="Asynchronous backend API driving crop recommendation, disease detection and farm management.",
    version="1.0.0",
    lifespan=lifespan
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict to PWA domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount Routers
# app.include_router(api_router, prefix="/api/v1")

@app.get("/health", tags=["Health"])
def health_check():
    return {"status": "healthy", "service": "agriwise-api"}
