# SreyasEats

**Tap. Order. Eat.** A campus canteen ordering web app: product design, system architecture and a React design system.

![Status: paused](https://img.shields.io/badge/status-paused-lightgrey)
![Stage: design and frontend](https://img.shields.io/badge/stage-design%20%2B%20frontend-0e2a66)
![React 19](https://img.shields.io/badge/React-19-1850b0)
![TypeScript](https://img.shields.io/badge/TypeScript-6-1850b0)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-1850b0)

![SreyasEats landing page](docs/screenshots/03-step6-landing.png)

> **Project status: paused (17 December 2026).** SreyasEats was designed as a pilot for a college canteen. The college declined the pilot for now, so the project is kept as a design, architecture and frontend portfolio project. It is **not deployed**, has **no backend or database**, and processes **no payments**. All menus, people and figures in the screenshots are DEMO data.

## What it is

One responsive web app, used in the browser on phones, tablets and desktops, with four role-based portals:

| Portal | Purpose |
| --- | --- |
| Student | Pre-order canteen food and collect it at the counter with a QR token |
| Faculty | Order for staffroom delivery or canteen pickup |
| Canteen staff | Run a live order board: accept, prepare, hand over, send deliveries |
| Admin | Manage users, outlets, settings, payments and launch configuration |

## Screenshots

| Design system (committed) | Canteen order board (draft) |
| --- | --- |
| ![Design system colours](docs/screenshots/01-design-system-colours.png) | ![Vendor order board](docs/screenshots/12-step6-vendor-board.png) |
| **Student menu (draft)** | **Admin dashboard (draft)** |
| ![Student menu](docs/screenshots/06-step6-student-menu.png) | ![Admin dashboard](docs/screenshots/14-step6-admin-dashboard.png) |

"Draft" screens come from unfinished, uncommitted router and portal code; see [all 14 screenshots with captions](docs/screenshots/README.md).

## What exists and what does not

| Area | State |
| --- | --- |
| Product requirements: workflows, 14-state order lifecycle, payment lifecycle, refunds, edge cases | Written and approved |
| Architecture: FastAPI as the single gatekeeper, Supabase PostgreSQL schema, REST API, role permissions | Written and approved |
| Faculty-first launch revision: static UPI QR payments verified by canteen staff | Written, not approved |
| Frontend design system: tokens, about 20 accessible components, motion, live gallery | Built and committed |
| Router, portal screens, login screens | Drafted, unfinished, not committed |
| Backend, database, authentication, payments | Designed only, not built |
| Deployment | None |

## Documentation

| Document | Status |
| --- | --- |
| [Phase 0: Product requirements and workflows](docs/01-phase-0-requirements-rev3.md) | Approved |
| [Phase 1: Architecture, database, API and folder structure](docs/02-phase-1-architecture.md) | Approved |
| [Phase 2 plan: Design system and frontend setup](docs/03-phase-2-plan.md) | Approved plan with progress log |
| [Faculty-first revision](docs/04-faculty-first-revision-PROPOSAL.md) | Proposal |
| [Project freeze and handover](docs/05-project-freeze-handover-PROPOSAL.md) | Proposal |

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend (built) | React 19, Vite, TypeScript, Tailwind CSS 4, Motion, Lucide React |
| Backend (designed) | Python, FastAPI, SQLAlchemy, Pydantic, Alembic |
| Database and auth (designed) | Supabase PostgreSQL, Supabase Auth verified with PyJWT |

Design choices worth a look: payment status kept separate from order status, money stored as whole paise, a payment can never be marked paid by the customer's own action, every timing and policy is an admin setting, and WCAG AA contrast with 44 px touch targets throughout.

## Run the design system locally

Requires Node.js 26.

```powershell
cd frontend
npm ci
npm run dev
```

Then open the local address Vite prints. The committed code contains the design system and its gallery; the portal screens in the screenshots are not in this repository yet.

## Project structure

```text
SreyasEats/
  frontend/   React web app (design system)
  docs/       Requirements, architecture, plans, handover, screenshots
```
