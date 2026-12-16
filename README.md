# SreyasEats

**Tap. Order. Eat.** — a campus food ordering web application for Sreyas Institute of Engineering and Technology, Hyderabad.

> Status: in development (Phase 2 — design system and frontend setup).
> This is a student project. College approval is pending; all menus, outlets and locations are DEMO data, and all payments are SIMULATED.

## What it is

One responsive web app, used in the browser on phones, tablets and desktops, with four role-based portals:

- **Students** pre-order canteen food for counter pickup and collect it with a QR token.
- **Faculty** order to approved staffrooms and confirm delivery with a one-time code.
- **Vendors** manage orders, menus, capacity and handovers from a live order board.
- **Admins** manage users, outlets, settings, payments and reports.

## Tech stack

| Layer              | Tools                                                                     |
| ------------------ | ------------------------------------------------------------------------- |
| Frontend           | React, Vite, TypeScript, Tailwind CSS, React Router, Motion, Lucide React |
| Backend (planned)  | Python, FastAPI, SQLAlchemy, Pydantic, Alembic                            |
| Database (planned) | Supabase PostgreSQL                                                       |

## Run the frontend locally (Windows)

Requires Node.js 26 LTS.

    cd frontend
    npm install
    npm run dev

Then open http://localhost:5173.

Other scripts: `npm run build`, `npm run lint`, `npm run format`, `npm run format:check`.

## Project structure

    SreyasEats/
      frontend/   React web app
      backend/    FastAPI API (from Phase 7)
      docs/       Design decisions
