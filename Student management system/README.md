# Student Management System

A specification-driven web application for managing students, courses, enrollments, attendance, marks, and role-based access.

> The `frontend/` folder contains a runnable React prototype. Backend APIs and database persistence are planned but not implemented yet.

## Overview

The Student Management System (SMS) is designed for a college office that currently manages academic records in spreadsheets. The application provides two experiences:

- **Admin:** manage students, courses, enrollments, attendance, marks, and dashboard statistics.
- **Student:** view only their own profile, courses, attendance, marks, and grades.

The project is intended to be built with React, Python Flask, and SQLite, with authorization enforced by the backend.

## Core Features

- Secure login, logout, session restoration, and password change
- Admin-only student and course management
- Search, filtering, sorting, and pagination
- Student-course enrollment and unenrollment
- Attendance entry and per-course attendance summaries
- Marks entry, course percentage calculation, and letter grades
- Student self-service portal with strict data isolation
- Admin dashboard statistics and recent-student activity
- Soft deactivation instead of permanent student deletion

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, JavaScript, Vite, HTML, CSS |
| Backend | Python, Flask, Flask-SQLAlchemy |
| Authentication | Flask-JWT-Extended |
| Database | SQLite |
| Validation | Marshmallow |
| Testing | Pytest, React testing tools |

## Intended Project Structure

```text
student-management-system/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── app/
│   ├── tests/
│   ├── .env.example
│   ├── requirements.txt
│   ├── run.py
│   └── seed.py
└── docs/
    └── project documents
```

## Setup

### Prerequisites

- Python 3.11 or newer
- Node.js 20 or newer
- Git
- A modern browser

### Backend

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

```powershell
# Windows PowerShell
.venv\Scripts\Activate.ps1
```

```bash
# macOS or Linux
source .venv/bin/activate
```

Install dependencies:

```bash
pip install flask flask-sqlalchemy flask-jwt-extended flask-cors marshmallow python-dotenv pytest
pip freeze > requirements.txt
```

Create `backend/.env` from `.env.example` and set secure values:

```env
FLASK_ENV=development
SECRET_KEY=change-me
JWT_SECRET_KEY=change-me-too
DATABASE_URL=sqlite:///sms.db
CORS_ORIGIN=http://localhost:5173
```

Run the API and tests:

```bash
python run.py
python seed.py
pytest -q
```

The API runs at `http://localhost:5000/api/v1`.

### Frontend

```bash
cd frontend
npm install
npm run dev
npm run lint
npm run build
```

The frontend runs at `http://localhost:5173`.

## Demo Credentials

The seed data is intended to provide these development-only credentials:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@sms.test` | `Admin@123` |
| Student | `asha.rao@sms.test` | `Student@123` |

These credentials are for local demos only. Never reuse them in a production environment.

## Development Workflow

1. Read the project requirements completely.
2. Create a `plan.md` that references requirement IDs.
3. Build one vertical slice at a time.
4. Add backend tests and frontend checks for each completed slice.
5. Run the API, frontend, lint, build, and test commands before submitting.
6. Review all AI-generated code for security, correctness, and requirement coverage.

## Testing

The expected test workflow is:

```bash
# Backend
cd backend
pytest -q

# Frontend
cd frontend
npm run lint
npm run build
```

## Known Limitations

- The frontend is a demo prototype with in-memory data; it does not yet connect to a Flask API or SQLite database.
- No screenshots are included yet.
- Email/SMS, payment management, timetables, hostel, library, file uploads, real-time features, and multi-college support are intentionally excluded.
- Teacher-role functionality is a stretch goal and is not part of the MVP.

## Future Improvements

- Add a teacher role and faculty workflows
- Add a cloud deployment configuration
- Add automated frontend end-to-end tests
- Add CSV export for filtered student lists
- Add a richer dashboard with charts
