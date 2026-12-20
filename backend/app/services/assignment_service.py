
import random
import uuid

from sqlalchemy.orm import Session

from app.models.entities import SantaGroup, Participant, Assignment


def generate_assignments(db: Session, group_id: str):
    group = (
        db.query(SantaGroup)
        .filter(SantaGroup.group_id == group_id)
        .first()
    )

    if not group:
        raise ValueError("Group not found.")

    if group.draw_started:
        raise ValueError("Assignments have already been generated.")

    participants = (
        db.query(Participant)
        .filter(Participant.group_id == group_id)
        .all()
    )

    if len(participants) < 2:
        raise ValueError("At least two participants are required.")

    # Randomly shuffle receivers until nobody gets themselves.
    givers = participants[:]
    receivers = participants[:]

    for _ in range(1000):
        random.shuffle(receivers)

        if all(
            giver.participant_id != receiver.participant_id
            for giver, receiver in zip(givers, receivers)
        ):
            break
    else:
        raise ValueError("Unable to generate valid assignments.")

    # Store assignments in the database.
    for giver, receiver in zip(givers, receivers):
        assignment = Assignment(
            assignment_id=str(uuid.uuid4()),
            group_id=group_id,
            giver_id=giver.participant_id,
            receiver_id=receiver.participant_id
        )
        db.add(assignment)

    group.draw_started = True
    db.commit()

    return {
        "message": "Secret Santa assignments generated successfully!",
        "groupId": group_id,
        "totalAssignments": len(participants)
    }


def get_assignment(db: Session, participant_id: str, group_id: str):
    assignment = (
        db.query(Assignment)
        .filter(
            Assignment.giver_id == participant_id,
            Assignment.group_id == group_id
        )
        .first()
    )

    if not assignment:
        raise ValueError("Assignment not found. The draw may not have started.")

    receiver = (
        db.query(Participant)
        .filter(
            Participant.participant_id == assignment.receiver_id
        )
        .first()
    )

    if not receiver:
        raise ValueError("Assigned participant not found.")

    return {
        "receiver": {
            "participantId": receiver.participant_id,
            "name": receiver.name
        }
    }
