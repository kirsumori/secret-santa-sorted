
import uuid
import secrets
import string

from sqlalchemy.orm import Session

from app.models.entities import SantaGroup, Participant
from app.models.schemas import GroupCreate, GroupJoin


def generate_invitation_code(db: Session):
    characters = string.ascii_uppercase + string.digits

    while True:
        code = "".join(
            secrets.choice(characters) for _ in range(8)
        )

        existing = (
            db.query(SantaGroup)
            .filter(SantaGroup.invitation_code == code)
            .first()
        )

        if not existing:
            return code


def create_group(db: Session, details: GroupCreate):
    group_id = str(uuid.uuid4())

    group = SantaGroup(
        group_id=group_id,
        group_name=details.groupName.strip(),
        created_by=details.createdBy.strip(),
        invitation_code=generate_invitation_code(db),
        budget=details.budget,
        exchange_date=details.exchangeDate,
        include_organiser=details.includeOrganiser,
        draw_started=False
    )

    db.add(group)

    organiser_participant_id = None

    if details.includeOrganiser:
        organiser_participant_id = str(uuid.uuid4())

        organiser = Participant(
            participant_id=organiser_participant_id,
            group_id=group_id,
            name=details.createdBy.strip(),
            city="",
            is_organiser=True
        )

        db.add(organiser)

    db.commit()
    db.refresh(group)

    return {
        "group": {
            "groupId": group.group_id,
            "groupName": group.group_name,
            "createdBy": group.created_by,
            "invitationCode": group.invitation_code,
            "budget": group.budget,
            "exchangeDate": group.exchange_date,
            "includeOrganiser": group.include_organiser,
            "drawStarted": group.draw_started
        },
        "organiserParticipantId": organiser_participant_id
    }


def join_group(db: Session, details: GroupJoin):
    code = details.invitationCode.strip().upper()

    group = (
        db.query(SantaGroup)
        .filter(SantaGroup.invitation_code == code)
        .first()
    )

    if not group:
        raise ValueError("Invalid invitation code.")

    if group.draw_started:
        raise ValueError("The Secret Santa draw has already started.")

    existing = (
        db.query(Participant)
        .filter(
            Participant.participant_id == details.participantId
        )
        .first()
    )

    if existing:
        raise ValueError("Participant ID already exists.")

    participant = Participant(
        participant_id=details.participantId,
        group_id=group.group_id,
        name=details.name.strip(),
        city=(details.city or "").strip(),
        is_organiser=False
    )

    db.add(participant)
    db.commit()
    db.refresh(participant)

    return {
        "message": "Successfully joined the group!",
        "groupId": group.group_id,
        "participantId": participant.participant_id,
        "groupName": group.group_name
    }


def get_group(db: Session, group_id: str):
    group = (
        db.query(SantaGroup)
        .filter(SantaGroup.group_id == group_id)
        .first()
    )

    if not group:
        raise ValueError("Group not found.")

    participants = (
        db.query(Participant)
        .filter(Participant.group_id == group_id)
        .all()
    )

    return {
        "group": {
            "groupId": group.group_id,
            "groupName": group.group_name,
            "createdBy": group.created_by,
            "invitationCode": group.invitation_code,
            "budget": group.budget,
            "exchangeDate": group.exchange_date,
            "includeOrganiser": group.include_organiser,
            "drawStarted": group.draw_started
        },
        "participants": [
            {
                "participantId": person.participant_id,
                "name": person.name,
                "city": person.city,
                "isOrganiser": person.is_organiser
            }
            for person in participants
        ],
        "drawStarted": group.draw_started
    }


def find_existing_participant(
    db: Session,
    invitation_code: str,
    name: str
):
    code = invitation_code.strip().upper()
    participant_name = name.strip()

    group = (
        db.query(SantaGroup)
        .filter(SantaGroup.invitation_code == code)
        .first()
    )

    if not group:
        raise ValueError("Invalid invitation code.")

    participant = (
        db.query(Participant)
        .filter(
            Participant.group_id == group.group_id,
            Participant.name.ilike(participant_name)
        )
        .first()
    )

    if not participant:
        raise ValueError(
            "No existing participant found with this name."
        )

    return {
        "message": "Existing participant found.",
        "groupId": group.group_id,
        "participantId": participant.participant_id,
        "groupName": group.group_name,
        "name": participant.name,
        "isOrganiser": participant.is_organiser
    }
