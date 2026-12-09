from pydantic import BaseModel, EmailStr, ConfigDict, HttpUrl, ValidationError, Field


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
