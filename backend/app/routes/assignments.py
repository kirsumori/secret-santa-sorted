
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.schemas import AssignmentCreate
from app.services import assignment_service

router = APIRouter(tags=["Assignments"])


@router.post("/groups/assign")
def create_assignments(
    details: AssignmentCreate,
    db: Session = Depends(get_db)
):
    try:
        return assignment_service.generate_assignments(
            db,
            details.groupId
        )
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))


@router.get("/assignments/me")
def get_my_assignment(
    participantId: str,
    groupId: str,
    db: Session = Depends(get_db)
):
    try:
        return assignment_service.get_assignment(
            db,
            participantId,
            groupId
        )
    except ValueError as error:
        raise HTTPException(status_code=404, detail=str(error))
