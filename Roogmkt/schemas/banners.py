from pydantic import BaseModel


class BannerCreate(BaseModel):
    image_url: str
    target_url: str
    priority: int


class BannerResponse(BaseModel):
    id: int
    image_url: str
    target_url: str
    priority: int
    impressions: int
    clicks: int
    is_active: bool

    class Config:
        orm_mode = True
