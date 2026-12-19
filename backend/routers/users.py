from fastapi import APIRouter, Depends, HTTPException, Response
from database import get_db
from schemas import UserCreate
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from schemas import UserResponse, UserLogin, TokenResponse
from models import User
from pwdlib import PasswordHash
from sqlalchemy import select
from auth import create_access_token, get_current_user

router = APIRouter(prefix="/users", tags=["Users"])


@router.post("/", response_model=UserResponse, status_code=201)
def create_user(user: UserCreate, db: Session = Depends(get_db)):
    password_hash = PasswordHash.recommended()

    new_user = User(
        hashed_password=password_hash.hash(user.password),
        username=user.username,
        email=str(user.email),
    )
    try:
        db.add(new_user)
        db.commit()

    except IntegrityError as e:
        db.rollback()

        if getattr(e.orig, "sqlstate", None) == "23505":
            raise HTTPException(
                status_code=409, detail="Username or email already exists"
            )

        raise

    db.refresh(new_user)
    return new_user


@router.post("/login")
def login(response: Response, user: UserLogin, db: Session = Depends(get_db)):
    stmt = select(User).where(
        User.email == user.email,
    )
    existing_user = db.scalars(stmt).first()
    # print("User found:", user if user is not None else "")

    if existing_user is None:
        raise HTTPException(
            status_code=401, detail="Invalid email or password credentials"
        )

    password_hash = PasswordHash.recommended()
    if not password_hash.verify(user.password, existing_user.hashed_password):
        raise HTTPException(
            status_code=401, detail="Invalid email or password credentials"
        )
    # print("passwrod valid")

    access_token = create_access_token(existing_user.id)
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=5400,
        path="/",
    )

    return {"message": "successfully logged in"}


@router.post("/logout")
def logout(response: Response):
    response.delete_cookie(key="access_token", path="/")

    return {"message": "Successfully logged out"}


@router.get("/me", response_model=UserResponse)
def read_current_user(user: User = Depends(get_current_user)):
    return user
