from fastapi import Depends, APIRouter, HTTPException, Query
from database import get_db
from models import Website, User, MonitoringResult
from datetime import datetime, timezone
from schemas import (
    WebsiteCreate,
    WebsiteReturn,
    WebsiteUpdate,
    MonitoringResultResponse,
    MonitoringResultStats,
)
from sqlalchemy.orm import Session
from sqlalchemy import select, func
from sqlalchemy.exc import IntegrityError
from auth import get_current_user_id, get_current_user

router = APIRouter(prefix="/websites", tags=["Websites"])


@router.get("/", response_model=list[WebsiteReturn])
def get_websites(
    db: Session = Depends(get_db), current_user_id: int = Depends(get_current_user_id)
):
    stmt = select(Website).where(Website.user_id == current_user_id)
    websites = db.scalars(stmt).all()

    return websites


@router.delete("/{website_id}", status_code=204)
def delete_website(
    website_id: int,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id),
):
    stmt = select(Website).where(
        Website.id == website_id, Website.user_id == current_user_id
    )
    website = db.scalar(stmt)

    if website is None:
        raise HTTPException(status_code=404, detail="Website not found")

    db.delete(website)
    db.commit()


@router.get("/{website_id}", response_model=WebsiteReturn)
def get_website(
    website_id: int,
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user_id),
):

    stmt = select(Website).where(Website.id == website_id, Website.user_id == user_id)
    website = db.scalars(stmt).first()

    if website is None:
        raise HTTPException(status_code=404, detail="Website not found")

    return website


@router.post("/", response_model=WebsiteReturn, status_code=201)
def create_website(
    data: WebsiteCreate,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id),
):
    time_of_check = datetime.now(timezone.utc)

    new_website = Website(
        url=str(data.url),
        next_check_at=time_of_check,
        monitoring_interval=data.monitoring_interval,
        user_id=current_user_id,
    )

    try:
        db.add(new_website)
        db.commit()
    except IntegrityError as e:
        db.rollback()

        if e.orig.sqlstate == "23505":
            raise HTTPException(
                status_code=409, detail="You are already monitoring this website"
            )

        raise

    db.refresh(new_website)

    return new_website


@router.patch("/{website_id}", response_model=WebsiteReturn)
def update_interval(
    update: WebsiteUpdate,
    website_id: int,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id),
):
    stmt = select(Website).where(
        Website.id == website_id, Website.user_id == current_user_id
    )
    website = db.scalar(stmt)

    if website is None:
        raise HTTPException(status_code=404, detail="website not found")

    website.monitoring_interval = update.monitoring_interval
    db.commit()
    db.refresh(website)
    return website


@router.get("/{website_id}/results", response_model=list[MonitoringResultResponse])
def get_results(
    website_id: int,
    limit: int = Query(default=100, ge=1, le=1000),
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id),
):
    stmt = select(Website).where(
        Website.id == website_id, Website.user_id == current_user_id
    )
    website = db.scalars(stmt).first()

    if not website:
        raise HTTPException(status_code=404, detail="website not found")

    stmt2 = (
        select(MonitoringResult)
        .where(MonitoringResult.website_id == website_id)
        .order_by(MonitoringResult.time_of_check.desc())
        .limit(limit)
    )
    monitoring_results = db.scalars(stmt2).all()

    return monitoring_results


@router.get("/{website_id}/stats", response_model=MonitoringResultStats)
def get_stats(
    website_id: int,
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user_id),
):
    stmt = select(Website).where(website_id == Website.id, Website.user_id == user_id)
    website = db.scalars(stmt).first()

    if not website:
        raise HTTPException(status_code=404, detail="Website not found")

    stmt2 = select(
        func.count().label("total_checks"),
        func.count().filter(MonitoringResult.is_up == True).label("successful_checks"),
        func.avg(MonitoringResult.response_time).label("average_latency"),
    ).where(MonitoringResult.website_id == website_id)

    stmt3 = (
        select(MonitoringResult)
        .where(MonitoringResult.website_id == website_id)
        .order_by(MonitoringResult.time_of_check.desc())
        .limit(1)
    )

    latest_result = db.scalar(stmt3)

    total_checks, successful_checks, average_latency = db.execute(stmt2).one()
    failed_checks = total_checks - successful_checks
    uptime_percentage = (
        (successful_checks / total_checks) * 100 if total_checks > 0 else None
    )

    current_status = latest_result.is_up if latest_result else None
    last_checked_at = latest_result.time_of_check if latest_result else None

    return {
        "total_checks": total_checks,
        "successful_checks": successful_checks,
        "average_latency": average_latency,
        "failed_checks": failed_checks,
        "uptime_percentage": uptime_percentage,
        "current_status": current_status,
        "last_checked_at": last_checked_at,
    }
