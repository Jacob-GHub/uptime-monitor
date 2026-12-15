import httpx
from datetime import datetime, timezone
from sqlalchemy.orm import Session
from fastapi import Depends, APIRouter, HTTPException
from models import Website, MonitoringResult
from database import get_db
import time


def is_website_up(url: str) -> bool:
    time_of_check = datetime.now(timezone.utc)
    start = time.perf_counter()

    try:
        response = httpx.head(url, follow_redirects=True, timeout=5.0)
        response_time = int((time.perf_counter() - start) * 1000)

        return {
            "time_of_check": time_of_check,
            "response_time": response_time,
            "is_up": response.is_success,
            "http_code": response.status_code,
        }

    except httpx.RequestError:
        return {
            "is_up": False,
            "http_code": None,
            "response_time": None,
            "time_of_check": time_of_check,
        }


def monitor_website(website: Website, db: Session = Depends(get_db)):
    result = is_website_up(website.url)

    monitoring_result = MonitoringResult(
        website_id=website.id,
        updown_status=result["updown_status"],
        http_code=result["http_code"],
        response_time=result["response_time"],
        time_of_check=result["time_of_check"],
    )

    db.add(monitoring_result)
    db.commit()
    db.refresh(monitoring_result)

    return monitoring_result
