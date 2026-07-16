from sqlalchemy import Column, Integer, String, DateTime
from database import Base

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(String)
    college_section = Column(String, index=True) # e.g., "Degree College"
    department = Column(String, index=True)      # e.g., "Science"
    sub_department = Column(String, index=True)  # e.g., "CS"
    venue = Column(String)
    date_time = Column(DateTime)
    registration_link = Column(String)
