from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import ContactSubmission

router = APIRouter(prefix="/api", tags=["contact"])

class ContactRequest(BaseModel):
    """Request schema for contact form submission."""
    name: str = Field(..., min_length=1, max_length=255)
    email: EmailStr
    company: str | None = Field(None, max_length=255)
    message: str = Field(..., min_length=1)

class ContactResponse(BaseModel):
    """Response schema for successful contact form submission."""
    id: int
    name: str
    email: str
    company: str | None
    message: str

    class Config:
        from_attributes = True

@router.post("/contact", response_model=ContactResponse, status_code=status.HTTP_201_CREATED)
def create_contact_submission(
    contact: ContactRequest,
    db: Session = Depends(get_db)
):
    """
    Create a new contact form submission.

    Stores the submission in the database and returns the created record.
    """
    db_contact = ContactSubmission(
        name=contact.name,
        email=contact.email,
        company=contact.company,
        message=contact.message
    )
    db.add(db_contact)
    db.commit()
    db.refresh(db_contact)

    return db_contact
