# DESIGN.md - EventSphere
### Prepared by: Yuvraj Singh Goraya (#300206199)

## Domain and Motivation
**Domain:** Event Planning Tool.
**Motivation:** Planning events—whether social gatherings, corporate conferences, or weddings—can be a logistical nightmare. EventSphere aims to provide a centralized, interactive platform where users can manage their events, track guest lists, and maintain task lists without the friction of multiple tools. The focus is on a premium user experience with cinematic visuals and intuitive navigation.

## Technology Stack
- **Backend Framework:** Python (FastAPI)
- **Frontend Approach:** JavaScript/TypeScript (React with Next.js)
- **Database:** SQLite (using SQLAlchemy ORM)
- **Styling:** Vanilla CSS
- **State Management:** React Hooks (useState, useEffect) and LocalStorage for JWT session management.

## Core Features
1. **User Authentication:** Secure registration and login system with JWT-based session management. All user data is private and scoped to the authenticated user.
2. **Dynamic Event Dashboard:** A visually stunning overview of all managed events with real-time status updates (Upcoming, Current, Completed).
3. **Full CRUD Lifecycle:** Create, Read, Update, and Delete capabilities for primary Event resources, including location, date, category, and budget tracking.
4. **Guest Management:** Add and manage guest lists for specific events, tracking RSVP status (Accepted, Pending, Declined).
5. **Interactive Task Tracking:** Event-specific TODO lists with completion toggles, ensuring no detail is missed during the planning phase.
6. **Advanced Visuals:** Integrated "Cinematic Backgrounds" and "Particle Effects" to provide a premium, high-end feel that differentiates EventSphere from generic productivity tools.

## Data Model
- **User:**
  - `id` (PK): Unique identifier.
  - `username` (Unique): User's login handle.
  - `email` (Unique): User's email address.
  - `hashed_password`: Securely stored password.
  - `profile_pic`: URL to the user's avatar.
- **Event:**
  - `id` (PK): Unique identifier.
  - `title`: Name of the event.
  - `description`: Detailed summary.
  - `date`: Timestamp of the event.
  - `location`: Venue or address.
  - `status`: Enum (Upcoming, Current, Completed).
  - `owner_id` (FK): Links to the `User` who created the event.
- **Guest:**
  - `id` (PK): Unique identifier.
  - `name`: Guest's name.
  - `email`: Guest's email.
  - `status`: RSVP status (Pending, Accepted, Declined).
  - `event_id` (FK): Links to the parent `Event`.
- **Task:**
  - `id` (PK): Unique identifier.
  - `title`: Task entry text.
  - `completed`: Boolean toggle.
  - `event_id` (FK): Links to the parent `Event`.
