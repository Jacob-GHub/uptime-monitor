from pydantic import BaseModel, EmailStr, ConfigDict, HttpUrl, ValidationError, Field
from datetime import datetime


class UserBase(BaseModel):
    username: str
    email: EmailStr


class UserCreate(UserBase):
    password: str


class UserResponse(UserBase):
    id: int
    model_config = ConfigDict(from_attributes=True)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class WebsiteBase(BaseModel):
    url: HttpUrl
    monitoring_interval: int = Field(
        ge=60, description="Must be greater than or equal to 60 seconds"
    )


class WebsiteReturn(WebsiteBase):
    id: int
    model_config = ConfigDict(from_attributes=True)


class WebsiteUpdate(BaseModel):
    monitoring_interval: int = Field(ge=60)


class WebsiteCreate(WebsiteBase):
    pass


class MonitoringResultResponse(BaseModel):
    id: int
    website_id: int
    time_of_check: datetime
    response_time: int | None
    updown_status: bool
    http_code: int | None

    model_config = ConfigDict(from_attributes=True)


class MonitoringResultStats(BaseModel):
    total_checks: int
    successful_checks: int
    average_latency: float | None
    failed_checks: int
    uptime_percentage: float | None
    current_status: bool | None
    last_checked_at: datetime | None
