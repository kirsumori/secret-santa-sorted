
from pydantic import BaseModel, Field
from typing import List, Optional


# Create Group
class GroupCreate(BaseModel):
    groupName: str = Field(min_length=1)
    createdBy: str = Field(min_length=1)
    budget: float = Field(gt=0)
    exchangeDate: str
    includeOrganiser: bool = True


# Join Group
class GroupJoin(BaseModel):
    invitationCode: str
    participantId: str
    name: str
    city: Optional[str] = ""


# Wishlist
class WishlistCreate(BaseModel):
    participantId: str
    items: List[str] = []


# Generate Assignment
class AssignmentCreate(BaseModel):
    groupId: str


# API Response
class MessageResponse(BaseModel):
    message: str
