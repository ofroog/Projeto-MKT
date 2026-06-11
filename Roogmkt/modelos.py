from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from database import Base
from sqlalchemy.sql import func


class Tenant(Base):
    __tablename__ = "tenants"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    public_key = Column(String, unique=True, index=True)


class User(Base):
    __tablename__ = "user"  # nome da tabela antiga no Neon
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    username = Column(String, unique=True, nullable=False)
    use_lead_page = Column(Boolean, default=False)
    whatsapp_link = Column(String, nullable=True)
    # 🔹 NOVOS CAMPOS (OBRIGATÓRIO)
    is_admin = Column(Boolean, default=False)
    must_change_password = Column(Boolean, default=True)
    
   


class Banner(Base):
    __tablename__ = "banners"

    id = Column(Integer, primary_key=True, index=True)
    tenant_id = Column(Integer, ForeignKey("tenants.id"))
    image_url = Column(String)
    target_url = Column(String)
    priority = Column(Integer)
    is_active = Column(Boolean, default=True)
    impressions = Column(Integer, default=0)
    clicks = Column(Integer, default=0)

    tenant = relationship("Tenant")

class AnalyticsEvent(Base):
    __tablename__ = "analytics_events"  # nome REAL da tabela no banco
    id = Column(Integer, primary_key=True, index=True)
    event_type = Column(String, nullable=False)
    story_id = Column(Integer, index=True, nullable=True)
    user_id = Column(Integer, index=True, nullable=True)
    timestamp = Column(DateTime, server_default=func.now())
    ip = Column(String)
    
    



class Story(Base):
    __tablename__ = "story"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, index=True)
    position = Column(Integer)
    title = Column(String)
    description = Column(String)
    button_link = Column(String)
    published = Column(Boolean, default=True)

    images = relationship("StoryImage", back_populates="story", cascade="all, delete")


class StoryImage(Base):
    __tablename__ = "story_image"

    id = Column(Integer, primary_key=True)
    story_id = Column(Integer, ForeignKey("story.id"))
    filename = Column(String)
    order = Column(Integer)

    story = relationship("Story", back_populates="images")