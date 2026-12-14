from app.routes import reports
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AccessPath AI",
    description="AI-powered accessibility intelligence platform",
    version="0.1.0"
)
app.include_router(reports.router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to AccessPath AI",
        "status": "Running"
    }

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "project": "AccessPath AI",
        "version": "0.1.0"
    }
