from pydantic import BaseModel
from datetime import datetime

# Base schema with all the fields
class EventBase(BaseModel):
    title: str
    description: str
    college_section: str
    department: str
    sub_department: str
    venue: str
    date_time: datetime
    registration_link: str

# Schema for creating an event (inherits from Base)
class EventCreate(EventBase):
    pass

# Schema for returning an event in the API response (includes the ID)
class EventResponse(EventBase):
    id: int

    # This tells Pydantic to read data even if it's a database object (ORM model)
    class Config:
        from_attributes = True
