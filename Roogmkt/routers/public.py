from fastapi import APIRouter, Depends, Request
from sqlalchemy.orm import Session
from database import get_db
from modelos import Story, StoryImage, AnalyticsEvent

router = APIRouter(prefix="/api/public", tags=["Public"])

@router.get("/banners")
def get_banners(client_id: int, db: Session = Depends(get_db)):
    stories = (
        db.query(Story)
        .filter(Story.user_id == client_id, Story.published == True)
        .order_by(Story.position.asc())
        .all()
    )

    response = []
    for story in stories:
        image = (
            db.query(StoryImage)
            .filter(StoryImage.story_id == story.id)
            .order_by(StoryImage.order.asc())
            .first()
        )
        if not image:
            continue

        response.append({
            "story_id": story.id,
            "image_url": image.filename,
            "link": story.button_link,
            "position": story.position
        })

    return response

@router.post("/analytics")
async def track_event(request: Request, db: Session = Depends(get_db)):
    data = await request.json()

    event = AnalyticsEvent(
        story_id=data["story_id"],
        event_type=data["event_type"],
        ip=request.client.host
       
    )

    db.add(event)
    db.commit()

    return {"status": "ok"}
