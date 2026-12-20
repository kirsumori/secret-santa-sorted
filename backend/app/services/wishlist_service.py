
import uuid

from datetime import datetime
from sqlalchemy.orm import Session

from app.models.entities import Wishlist, Participant


def save_wishlist(db: Session, participant_id: str, items: list):
    participant = (
        db.query(Participant)
        .filter(Participant.participant_id == participant_id)
        .first()
    )

    if not participant:
        raise ValueError("Participant not found.")

    wishlist = (
        db.query(Wishlist)
        .filter(Wishlist.participant_id == participant_id)
        .first()
    )

    if wishlist:
        wishlist.items = items
        wishlist.updated_at = datetime.utcnow()
    else:
        wishlist = Wishlist(
            wishlist_id=str(uuid.uuid4()),
            participant_id=participant_id,
            items=items
        )
        db.add(wishlist)

    db.commit()
    db.refresh(wishlist)

    return {
        "message": "Wishlist saved successfully!",
        "participantId": participant_id,
        "items": wishlist.items
    }


def get_wishlist(db: Session, participant_id: str):
    wishlist = (
        db.query(Wishlist)
        .filter(Wishlist.participant_id == participant_id)
        .first()
    )

    if not wishlist:
        return {
            "participantId": participant_id,
            "items": []
        }

    return {
        "participantId": participant_id,
        "items": wishlist.items
    }
