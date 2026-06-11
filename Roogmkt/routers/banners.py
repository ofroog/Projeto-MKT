from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from modelos import User, Story, StoryImage,AnalyticsEvent,Banner
from routers.auth import get_current_user
from supabase import create_client
import os
import uuid
from pydantic import BaseModel
from typing import List
from sqlalchemy import func, distinct



router = APIRouter(prefix="/admin/banners", tags=["Banners"])

# Conexão Supabase
supabase = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_SERVICE_KEY")
)
BUCKET = os.getenv("SUPABASE_BUCKET")

# --- Modelos de resposta
class BannerResponse(BaseModel):
    success: bool
    story_id: int

class BannerOut(BaseModel):
    id: int
    image_url: str
    target_url: str
    priority: int
    is_active: bool = True

    class Config:
        orm_mode = True

# --- Criar banner
@router.post("/", response_model=BannerResponse)
def create_banner(
    link: str = Form(...),
    priority: int = Form(...),
    image: UploadFile = File(...),
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    if not user:
        raise HTTPException(status_code=401, detail="Usuário não autorizado")

    # nome único do arquivo
    ext = image.filename.split(".")[-1]
    filename = f"{uuid.uuid4()}.{ext}"

    # lê o conteúdo do arquivo
    file_content = image.file.read()

    # upload Supabase
    supabase.storage.from_(BUCKET).upload(
        filename,
        file_content,
        {"content-type": image.content_type}
    )
    public_url = supabase.storage.from_(BUCKET).get_public_url(filename)

    # cria banner como story
    story = Story(
        user_id=user.id,
        position=priority,
        title="Banner",
        description="",  # <-- adicione esta linha
        button_link=link,
        published=True
    )
    db.add(story)
    db.commit()
    db.refresh(story)

    # imagem do banner
    img = StoryImage(
        story_id=story.id,
        filename=public_url,
        order=1
    )
    db.add(img)
    db.commit()

    return {"success": True, "story_id": story.id}

# --- Listar banners do usuário
@router.get("/", response_model=List[BannerOut])
def list_banners(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    stories = (
        db.query(Story)
        .filter(Story.user_id == user.id, Story.published == True)
        .order_by(Story.position.asc())
        .all()
    )

    banners_list = []
    for story in stories:
        image = (
            db.query(StoryImage)
            .filter(StoryImage.story_id == story.id)
            .order_by(StoryImage.order.asc())
            .first()
        )
        if not image:
            continue

        banners_list.append({
            "id": story.id,
            "image_url": image.filename,
            "target_url": story.button_link,
            "priority": story.position,
            "is_active": True
        })

    return banners_list



@router.delete("/{banner_id}")
def delete_banner(
    banner_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    story = (
        db.query(Story)
        .filter(
            Story.id == banner_id,
            Story.user_id == user.id
        )
        .first()
    )

    if not story:
        raise HTTPException(status_code=404, detail="Banner não encontrado")

    db.delete(story)
    db.commit()

    return {"success": True}

@router.get("/{banner_id}/insights")
def banner_insights(
    banner_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # 🔹 Banner = Story
    story = (
        db.query(Story)
        .filter(
            Story.id == banner_id,
            Story.user_id == current_user.id
        )
        .first()
    )

    if not story:
        raise HTTPException(status_code=404, detail="Banner não encontrado")

    total_impressions = (
        db.query(func.count())
        .filter(
            AnalyticsEvent.story_id == banner_id,
            AnalyticsEvent.event_type == "story_view",
        )
        .scalar()
    )

    total_clicks = (
        db.query(func.count())
        .filter(
            AnalyticsEvent.story_id == banner_id,
            AnalyticsEvent.event_type == "cta_click",
        )
        .scalar()
    )

    unique_ips = (
        db.query(func.count(distinct(AnalyticsEvent.ip)))
        .filter(AnalyticsEvent.story_id == banner_id)
        .scalar()
    )

    last_event = (
        db.query(func.max(AnalyticsEvent.timestamp))
        .filter(AnalyticsEvent.story_id == banner_id)
        .scalar()
    )

    ctr = round((total_clicks / total_impressions) * 100, 2) if total_impressions else 0

    return {
        "banner_id": banner_id,
        "impressions": total_impressions,
        "clicks": total_clicks,
        "unique_ips": unique_ips,
        "ctr": ctr,
        "last_event": last_event,
    }
