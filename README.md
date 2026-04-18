# EventSphere - Premium Event Planner
### Developed by: Yuvraj Singh Goraya (#300206199)

EventSphere is a simple but powerful tool for planning any event, from small get-togethers to large corporate meetings. Instead of using messy spreadsheets, you can manage your schedules, guest lists, and "to-do" tasks all in one beautiful place. The app features a modern, premium design that keeps your planning organized and stress-free.

## Project Workflow
1. **Secure Entry:** Create a private account and log in to keep your planning data safe.
2. **Launch an Event:** Start a new project by entering details like the name, date, and location.
3. **Manage Details:** Dive into each event to build a unique guest list and track specific to-do tasks.
4. **Dashboard Control:** Use the main dashboard to track your overall progress, upcoming deadlines, and guest counts at a glance.

## Quick Start

### 1. Prerequisites
- Python 3.9+
- Node.js 18+
- npm or yarn

### 2. Backend Setup
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate  # Windows
# source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
python main.py
```
The API will be available at `http://localhost:8000`.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The application will be available at `http://localhost:3000`.

### 4. Configuration
Ensure the `.env` files in both `backend` and `frontend` folders are configured (see `.env.example` in root).

## Features
- **Cinematic User Experience:** A high-end interface featuring smooth animations and dynamic particle effects that make event planning feel professional and modern.
- **Secure Multi-User Access:** A reliable authentication system using JWT tokens and encrypted passwords to keep your data private and securely scoped to your account.
- **Full Event Management:** Complete control over your events. Easily create, view, edit, and delete event details like title, location, date, and descriptions.
- **Interactive Guest Matrix:** Add and manage attendees for every event. Track RSVP statuses so you always know exactly who is coming.
- **Smart Task Tracking:** Every event has its own dedicated checklist. Toggle task completion to ensure every detail is covered during the planning phase.
- **Visual Schedule & Maps:** Integrated **Map** and **Calendar** views allow you to see your event locations and upcoming dates at a glance.

## Technology Stack
- **Frontend:** React (19.2.4), Next.js (16.2.2), Framer Motion (12.38.0), Lucide Icons.
- **Backend:** FastAPI, SQLAlchemy (ORM), Python-Jose (JWT).
- **Storage:** SQLite.

## Screenshots
### Authentication & Security
![Auth Page](screenshots/auth.png)
*Cinematic login experience with secure personal access.*

### Interactive Dashboard
![Dashboard](screenshots/dashboard.png)
*Core control center tracking overall progress, guest counts, and upcoming missions.*

### Event Management
![Managed Events](screenshots/managed_events.png)
*Detailed view of all planned events with status tracking and quick actions.*

### Geospatial Planning
![Event Map](screenshots/event_map.png)
*Interactive map view showing the distribution and locations of your upcoming events.*


## Known Limitations
- Real-time notifications for guest RSVPs are not yet implemented.
- Budget tracking is currently a single field rather than an itemized ledger.
- Settings panel is not fully working yet.
- Wanted to implement a Verification code screen for authentication.
- Real time Price tracking for events is not implemented yet.
- Google and Apple logins dont work on the Authentication page.