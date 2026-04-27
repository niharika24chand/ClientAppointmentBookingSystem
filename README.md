<<<<<<< HEAD
# AppointEase — Client Appointment Booking System

A full-stack client appointment management system built with **React** (frontend) and **Python Flask** (backend).

## Project Structure

```
AppointEase/
├── backend/
│   ├── app.py              # Flask REST API
│   ├── test_app.py         # Test suite (run after starting server)
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.jsx                     # Root app + navigation
│   │   ├── index.js                    # Entry point
│   │   ├── index.css                   # Global styles & design tokens
│   │   ├── utils/api.js                # API helper functions
│   │   └── components/
│   │       ├── UI.jsx                  # Reusable UI primitives
│   │       ├── Dashboard.jsx           # Stats + today's schedule
│   │       ├── BookAppointment.jsx     # New appointment form
│   │       ├── Appointments.jsx        # Full appointment list
│   │       └── Clients.jsx             # Client registration & directory
│   └── package.json
└── docs/
    ├── Project_Report.docx
    ├── SRS_Document.docx
    └── Presentation.pptx
```

## Quick Start

### 1. Backend (Python Flask)

```bash
cd backend
pip install -r requirements.txt
python app.py
# Server starts on http://localhost:5000
```

### 2. Frontend (React)

```bash
cd frontend
npm install
npm start
# App opens on http://localhost:3000
```

### 3. Run Tests

```bash
# With backend running in another terminal:
cd backend
python test_app.py
```

## API Base URL

`http://localhost:5000/api`

### Endpoints

| Method | Path                      | Description              |
|--------|---------------------------|--------------------------|
| GET    | /api/stats                | Dashboard statistics     |
| GET    | /api/clients              | List all clients         |
| POST   | /api/clients              | Register new client      |
| PUT    | /api/clients/:id          | Update client            |
| DELETE | /api/clients/:id          | Delete client            |
| GET    | /api/services             | List all services        |
| GET    | /api/appointments         | List appointments        |
| POST   | /api/appointments         | Book appointment         |
| PUT    | /api/appointments/:id     | Update appointment       |
| DELETE | /api/appointments/:id     | Cancel appointment       |
| GET    | /health                   | Health check             |

## Features

- **Dashboard** — live stats (total, confirmed, cancelled, clients) + today's schedule
- **Book Appointment** — client & service picker, date/time, conflict detection
- **Appointments** — filterable table with cancel action
- **Clients** — register, browse, and remove clients

## Tech Stack

| Layer    | Technology         |
|----------|--------------------|
| Frontend | React 18, CSS vars |
| Backend  | Python 3, Flask    |
| API      | REST / JSON        |
| Storage  | In-memory (demo)   |
=======
# ClientAppointmentBookingSystem
>>>>>>> aa134a8bf141a619fb39be77d16e749a922dc1ef
