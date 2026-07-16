from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# The "./" means the database file will be created in the same folder as this script
SQLALCHEMY_DATABASE_URL = "sqlite:///./events.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)

# This is what we use to interact with the database in our routes
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for our SQLAlchemy models
Base = declarative_base()

# Add this to the bottom of database.py
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
