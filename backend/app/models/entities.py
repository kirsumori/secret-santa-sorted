
from datetime import datetime

from sqlalchemy import (
    Column,
    String,
    Integer,
    Float,
    Boolean,
    DateTime,
    ForeignKey,
    JSON,
)
from sqlalchemy.orm import relationship

from app.database.connection import Base


class SantaGroup(Base):
    __tablename__ = "groups"

    group_id = Column(String, primary_key=True, index=True)
    group_name = Column(String, nullable=False)
    created_by = Column(String, nullable=False)
    invitation_code = Column(String, unique=True, nullable=False, index=True)
    budget = Column(Float, nullable=False)
    exchange_date = Column(String, nullable=False)
    include_organiser = Column(Boolean, default=True)
    draw_started = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    participants = relationship(
        "Participant",
        back_populates="group",
        cascade="all, delete-orphan"
    )


class Participant(Base):
    __tablename__ = "participants"

    participant_id = Column(String, primary_key=True, index=True)
    group_id = Column(
        String,
        ForeignKey("groups.group_id"),
        nullable=False
    )
    name = Column(String, nullable=False)
    city = Column(String, default="")
    is_organiser = Column(Boolean, default=False)

    group = relationship("SantaGroup", back_populates="participants")


class Assignment(Base):
    __tablename__ = "assignments"

    assignment_id = Column(String, primary_key=True, index=True)
    group_id = Column(
        String,
        ForeignKey("groups.group_id"),
        nullable=False
    )
    giver_id = Column(
        String,
        ForeignKey("participants.participant_id"),
        nullable=False
    )
    receiver_id = Column(
        String,
        ForeignKey("participants.participant_id"),
        nullable=False
    )


class Wishlist(Base):
    __tablename__ = "wishlists"

    wishlist_id = Column(String, primary_key=True, index=True)
    participant_id = Column(
        String,
        ForeignKey("participants.participant_id"),
        nullable=False,
        unique=True
    )
    items = Column(JSON, default=list)
    updated_at = Column(DateTime, default=datetime.utcnow)
