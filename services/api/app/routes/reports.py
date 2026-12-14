from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
from datetime import datetime, timezone

router = APIRouter(
    prefix="/api/reports",
    tags=["Accessibility Reports"]
)


class ReportCreate(BaseModel):
    title: str
    category: str
    description: str
    latitude: float
    longitude: float


reports = []


@router.post("/")
def create_report(report: ReportCreate):
    new_report = {
        "id": len(reports) + 1,
        "title": report.title,
        "category": report.category,
        "description": report.description,
        "latitude": report.latitude,
        "longitude": report.longitude,
        "status": "Pending verification",
        "created_at": datetime.now(timezone.utc).isoformat()
    }

    reports.append(new_report)

    return {
        "message": "Accessibility report submitted successfully",
        "report": new_report
    }


@router.get("/")
def get_reports():
    return {
        "total": len(reports),
        "reports": reports
    }