
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.schemas import WishlistCreate
from app.services import wishlist_service

router = APIRouter(prefix="/wishlists", tags=["Wishlists"])


@router.post("")
def save_wishlist(
    details: WishlistCreate,
    db: Session = Depends(get_db)
):
    try:
        return wishlist_service.save_wishlist(
            db,
            details.participantId,
            details.items
        )
    except ValueError as error:
        raise HTTPException(status_code=404, detail=str(error))


@router.get("/{participant_id}")
def get_wishlist(
    participant_id: str,
    db: Session = Depends(get_db)
):
    return wishlist_service.get_wishlist(db, participant_id)
