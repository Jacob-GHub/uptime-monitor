from fastapi import Depends, APIRouter, HTTPException
from database import get_db
from models import Website, User
from schemas import WebsiteCreate, WebsiteReturn, WebsiteUpdate
from sqlalchemy.orm import Session
from sqlalchemy import select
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
    new_website = Website(
        url=str(data.url),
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
