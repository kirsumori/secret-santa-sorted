
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.schemas import GroupCreate, GroupJoin
from app.services import group_service

router = APIRouter(prefix="/groups", tags=["Groups"])


@router.post("")
def create_group(
    details: GroupCreate,
    db: Session = Depends(get_db)
):
    try:
        return group_service.create_group(db, details)
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))


@router.post("/join")
def join_group(
    details: GroupJoin,
    db: Session = Depends(get_db)
):
    try:
        return group_service.join_group(db, details)
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))


@router.post("/return")
def return_to_group(
    details: GroupJoin,
    db: Session = Depends(get_db)
):
    try:
        return group_service.find_existing_participant(
            db,
            details.invitationCode,
            details.name
        )
    except ValueError as error:
        raise HTTPException(status_code=404, detail=str(error))


@router.get("/{group_id}")
def get_group(
    group_id: str,
    db: Session = Depends(get_db)
):
    try:
        return group_service.get_group(db, group_id)
    except ValueError as error:
        raise HTTPException(status_code=404, detail=str(error))
