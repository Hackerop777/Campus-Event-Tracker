from fastapi import FastAPI, Depends, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import Optional

# Import our custom files
import models, schemas
from database import engine, Base, get_db

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Campus Event Central API")

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- API ROUTES ---

# 1. CREATE EVENT (For the Admin Portal)
@app.post("/api/events", response_model=schemas.EventResponse)
def create_event(event: schemas.EventCreate, db: Session = Depends(get_db)):
    # Convert Pydantic model to dictionary and create SQLAlchemy model
    db_event = models.Event(**event.model_dump())
    db.add(db_event)
    db.commit()
    db.refresh(db_event)
    return db_event

# 2. GET EVENTS (For the Student Dashboard)
@app.get("/api/events", response_model=list[schemas.EventResponse])
def get_events(
    college_section: Optional[str] = Query(None),
    department: Optional[str] = Query(None),
    sub_department: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    # Start with a base query (SELECT * FROM events)
    query = db.query(models.Event)
    
    # Dynamically add filters only if the user provided them
    if college_section:
        query = query.filter(models.Event.college_section == college_section)
    if department:
        query = query.filter(models.Event.department == department)
    if sub_department:
        query = query.filter(models.Event.sub_department == sub_department)
    
    # Order by newest first (reverse chronological)
    query = query.order_by(models.Event.date_time.desc())
    
    return query.all()
