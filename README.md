#  Campus Event Central

A lightweight, high-performance web application that acts as a single source of truth for all campus events. It solves the problem of scattered event information by providing a centralized, filterable hub for students and a secure portal for club managers.

## 🚀 Features

- **Unified Student Dashboard:** View all upcoming events in a clean, cartoonish UI.
- **Hierarchical Filtering:** Instantly filter events by College Section → Department → Sub-Department without page reloads.
- **Admin Portal:** Secure, simple form for club managers to Create, Read, Update, and Delete (CRUD) events.
- **Responsive Design:** Fully mobile-friendly with smooth animations and a sky-blue aesthetic.

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite, Tailwind CSS
- **Backend:** Python, FastAPI
- **Database:** SQLite, SQLAlchemy ORM

## 📦 Installation & Setup

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install fastapi uvicorn sqlalchemy pydantic
uvicorn main:app --reload
