# SreyasEats — Phase 1: Architecture, Database, API & Folder Structure

Dec 15, 2026 B. Rohan

This design implements the approved Phase 0 Revision 3 document exactly; where the two differ, Phase 0 wins and this document gets corrected. No application code is written in this phase.

**Status: APPROVED on 15 December 2026**, including all six decisions in the decision log.

## Phase 1 in one minute

Phase 1 turns the Phase 0 rules into a blueprint: which programs exist, where every piece of data lives, which URL does what, and where each file goes. Phase 2 onward only fills in this blueprint, so a mistake caught here saves a rewrite later.

The core decision: **the browser never touches the database directly.** The React app talks only to our FastAPI backend (plus Supabase Auth for signing in). FastAPI checks who you are, checks your permission, enforces the order and payment rules, and only then reads or writes Supabase PostgreSQL. One gatekeeper means the rules live in one place.

Concepts you will meet in this phase:

- **Client–server architecture:** the browser (client) asks; the server decides. Anything that must be trusted (prices, permissions, payment status) is decided on the server.
- **REST API:** URLs name things (`/orders/{id}`) and HTTP methods say what to do (GET reads, POST creates or triggers an action, PATCH changes part of something).
- **JWT (JSON Web Token):** a signed pass issued by Supabase Auth after login. FastAPI checks the signature with Supabase's public key, so nobody can forge one.
- **ORM (SQLAlchemy):** Python classes that map to tables, so we write `Order` instead of raw SQL most of the time.
- **Migrations (Alembic):** versioned scripts that create and change tables. The database schema is code, reviewed in Git like everything else.
- **Normalisation:** each fact is stored once (a user's name lives in one row), and other tables point to it with foreign keys.
- **Constraints and indexes:** constraints stop bad data at the database (no negative price, no duplicate roll number); indexes make frequent lookups fast.
- **Transactions and row locks:** several changes succeed or fail together; a lock stops two requests grabbing the last slot place at the same moment.
- **State machine in code:** one function decides whether a status change is allowed, and every endpoint goes through it.
- **Outbox pattern:** instead of calling the payment gateway in the middle of a database change, we write "refund needed" into a table in the same transaction, and a worker carries it out afterwards. No refund is ever forgotten, even if the server crashes.
- **Idempotency key:** a unique ID sent with a request so that repeating it (double tap, network retry) cannot create a second order or charge.

## Technology choices and trade-offs

Every tool is free for development and fits the approved stack; the only real constraints are Supabase's free-tier limits and free hosting going to sleep when idle.

| Layer | Choice | Why | Trade-off we accept |
| --- | --- | --- | --- |
| Frontend | React + Vite + TypeScript | Fast dev server, typed code catches mistakes before the browser does | More setup than plain JavaScript |
| Styling and motion | Tailwind CSS, Framer Motion, Lucide React | Consistent design tokens, subtle animation, one icon set | Long class lists; we keep them readable with small components |
| Routing | React Router | Separate route trees for /student, /faculty, /vendor, /admin | Must guard routes in the UI and on the server |
| Server data | TanStack Query (React Query) | Caching, refetch every \~10 s for order status, retries | One extra library to learn; replaces hand-written loading code |
| Backend | Python FastAPI | Automatic request validation and interactive docs at /docs | Must structure the project ourselves (FastAPI does not impose one) |
| Validation | Pydantic v2 | Request and response schemas, settings from environment variables | Schemas and ORM models are separate classes (deliberately) |
| Database access | SQLAlchemy 2.0, synchronous, psycopg 3 driver | Synchronous code is easier to learn and debug; FastAPI runs it in a thread pool | Lower peak throughput than async; far beyond a canteen's needs |
| Migrations | Alembic | Every schema change is a versioned file in Git | Must review auto-generated migrations by hand |
| Database | Supabase PostgreSQL (only database) | Real Postgres: constraints, transactions, row locks, enums, JSONB | Free-tier limits below |
| Authentication | Supabase Auth, verified in FastAPI with JWKS | Password hashing, email verification and sessions handled for us | Two systems to understand: Supabase issues the pass, FastAPI checks it |
| Food images | Supabase Storage, public bucket for menu photos | Same project, no extra service | 1 GB free storage, so images are resized before upload |
| Scheduled jobs | Supabase Cron (pg\_cron) calling a protected FastAPI endpoint | Keeps all business logic in Python; runs even when nobody is using the app | Jobs can run up to about a minute late on free hosting; every rule also self-checks expiry |
| Payments | Our own payment simulator inside FastAPI | Free, no merchant account, labelled SIMULATED | We must build it; a real gateway plugs into the same interface later |

### Free-tier limits that shape the design

| Service | Limit | What we do about it |
| --- | --- | --- |
| Supabase database | 500 MB per project; 2 active free projects | Small tables, no images in the database; one project for development, one for the demo |
| Supabase Storage | 1 GB file storage | Resize menu photos (for example to 800 px WebP) before upload |
| Supabase egress | 5 GB per month | Paginate lists; cache menu responses |
| Supabase Auth | 50,000 monthly active users | Far above campus size |
| Supabase pausing | Free projects pause after 1 week of inactivity | Not prevented by our scheduled jobs: we monitor database activity in the Supabase dashboard, and restore a paused project manually from the dashboard (the demo project is most at risk during holidays) |
| Supabase backups | No automatic backups on Free | A manual weekly export of the demo database (Phase 10) |
| Free web hosting (Render, example) | Free web services spin down after 15 minutes without traffic and take about a minute to wake | Acceptable for demos; hosting is decided in Phase 10 |

Limits checked on 15 December 2026 on the [Supabase pricing page](https://supabase.com/pricing) and Render's [spin-down article](https://render.com/articles/do-render-apps-sleep-or-have-cold-starts). Pricing pages change, so we re-check before deployment.

## System architecture

Three parts: the React app in the browser, the FastAPI backend as the single gatekeeper, and Supabase providing Auth, PostgreSQL, Storage and Cron. The payment simulator lives inside FastAPI behind the same interface a real gateway will use.

*Diagram: The browser reaches data only through FastAPI (system architecture · browser, FastAPI, Supabase, 8 connections)*

Supabase Auth issues sign-in tokens; FastAPI enforces every rule before touching PostgreSQL\
Browser · React app · Student portal · Faculty portal · Vendor portal · Admin portal · Vite, TypeScript · React Query polling · supabase-js sign-in · Simulator page · SIMULATED banner\
FastAPI backend (Python) · API routes · /api/v1, webhooks, jobs · token, role, permission checks · Services and rules · orders, payments, refunds · state machines, audit, outbox · Payment gateway interface · simulator now · real gateway after approval · Job tick · holds, timeouts, no-shows · outbox, reconciliation\
Supabase (free plan) · Auth · sign-in, JWKS keys · PostgreSQL · app: 24 tables · sim: gateway records · private, RLS on · Storage · menu photos · Cron (pg\_cron) · one-minute tick\
1 · 2 · 3 · 4 · 5 · 6 · 7 · 8

| # | Connection | Carries |
| --- | --- | --- |
| 1 | React app to FastAPI | Every business request over HTTPS with the Supabase access token |
| 2 | React app to Supabase Auth | Sign-up, sign-in and session refresh only |
| 3 | FastAPI to Supabase Auth | Public JWKS keys (cached) to verify tokens; admin API to invite staff |
| 4 | FastAPI to PostgreSQL | All data, through SQLAlchemy and the session pooler |
| 5 | FastAPI to Storage | Uploading resized menu photos (the browser then reads them by public URL) |
| 6 | Gateway to FastAPI API | Signed payment and refund webhooks |
| 7 | Simulator page to simulator | Succeed, fail, late, duplicate or double-charge buttons (SIMULATED mode only) |
| 8 | Supabase Cron to job tick | One protected call per minute |

The services layer calls the gateway interface to create payments and refunds, and the job tick calls the same services a vendor's button would.

## How the parts talk

Every business action follows the same path through FastAPI, so once you understand one request you understand all of them.

### Life of one request: "Mark ready" on the vendor board

1. **Browser:** the counter staff taps Mark ready. React calls `POST /api/v1/vendor/orders/{id}/mark-ready` with the access token.
2. **Router (`api/`):** FastAPI validates the URL and body with Pydantic.
3. **Dependencies (`api/deps.py`):** verify the token with the cached JWKS, load the user, check role VENDOR, permission OWNER or COUNTER.
4. **Service (`services/orders.py`):** open a transaction, lock the order row, check it belongs to the staff member's outlet.
5. **Domain (`domain/order_states.py`):** is PREPARING to READY allowed for COUNTER? Yes.
6. **Database:** update the order, insert a history row, insert a notification for the customer, commit.
7. **Response:** the updated order goes back as JSON; React Query refreshes the board.
8. **Customer's phone:** its next \~10-second refresh shows READY and the alert.

### Who talks to whom

| From | To | How | Carries |
| --- | --- | --- | --- |
| React app | Supabase Auth | supabase-js over HTTPS | Sign-up, sign-in, session refresh |
| React app | FastAPI | HTTPS JSON with Bearer token | Everything else |
| React app | Supabase Storage | Public image URLs | Menu photos (read-only) |
| FastAPI | Supabase PostgreSQL | SQLAlchemy over the session pooler (port 5432, IPv4, TLS required) | All reads and writes |
| FastAPI | Supabase Auth | Public JWKS (cached); admin API with the secret key | Token verification; staff invitations |
| FastAPI | Supabase Storage | Secret key, server-side | Uploading resized menu photos |
| FastAPI | Payment gateway (simulator now) | Gateway interface | Create payment, fetch status, refund, list transactions |
| Gateway (simulator now) | FastAPI | Signed webhook | Payment and refund results |
| Supabase Cron | FastAPI | pg\_net HTTPS call with internal token | One-minute job tick |

### Why the session pooler

Supabase offers three ways to connect. The direct connection is IPv6-only on the free plan, and many home and college networks are IPv4-only. The shared pooler in **session mode** works over IPv4 and supports prepared statements, which SQLAlchemy and Alembic use, so we use it for both the app and migrations. Transaction mode (port 6543) is designed for serverless functions and drops session features, so we do not need it.

### The online order, end to end

The full payment flow (order, hold, checkout, webhook, return page, late-webhook check) is written step by step in the payment section below, because it is where most edge cases live.

## Authentication and role-based permissions

Supabase Auth proves **who** you are; FastAPI decides **what** you may do, using the role and permission stored in our own database on every request.

### Accounts

- **Students** sign up themselves (email and password) at the student portal. Their account starts as PENDING\_APPROVAL and cannot order until the admin approves it (Phase 0 default, until the college picks a verification method).
- **Faculty, vendor staff and admins** are created by the admin. FastAPI calls Supabase's admin API with the secret key (server-side only) to send an invitation email; the person sets their own password.
- One email = one account = one role. Vendor accounts also have a staff permission (OWNER, COUNTER or RUNNER) and belong to exactly one outlet.

### Signing in to a portal

1. The user opens `/student/login` (or `/faculty`, `/vendor`, `/admin`) and signs in through supabase-js.
2. Supabase Auth returns a short-lived **access token** (a JWT) and a refresh token; supabase-js stores and refreshes them automatically.
3. The app calls `GET /api/v1/me` with `Authorization: Bearer <access token>`.
4. FastAPI verifies the token and returns the user's role, status, permission and outlet.
5. If the role does not match the portal (a student on the vendor login), the app shows "This is not a vendor account" and signs out. Separate login pages are a UX feature; the server check is the security feature.

### How FastAPI verifies a token

- The project uses Supabase's **asymmetric JWT signing keys**. FastAPI downloads the public keys once from `https://<project-ref>.supabase.co/auth/v1/.well-known/jwks.json`, caches them, and verifies each token locally: signature, expiry, issuer (`https://<project-ref>.supabase.co/auth/v1`) and audience (`authenticated`). No call to Supabase per request.
- The token's `sub` (user ID) is used to load our own `users` row. Role, status and permission come from that row, **not** from the token, so deactivating someone or changing their role takes effect on their very next request.
- A missing, expired or forged token gets `401`. A valid token without permission gets `403`. Someone else's order gets `404` (so we never confirm that it exists).

### Permission checks in layers

Each endpoint declares what it needs, and FastAPI runs the checks before any business code:

1. `current_user`: token valid and account ACTIVE.
2. `require_role(...)`: for example only VENDOR.
3. `require_permission(...)`: for example only OWNER, or COUNTER and OWNER.
4. **Ownership and scope** inside the service: a customer only sees their own orders; vendor staff only see their own outlet; a runner only sees orders assigned to them.
5. **State rules** in the state machine: even an owner cannot cancel a READY order.

### Permission matrix

| Capability | Student | Faculty | Owner | Counter | Runner | Admin |
| --- | --- | --- | --- | --- | --- | --- |
| Browse menu, see open outlets | Yes | Yes | Own outlet | Own outlet | No | Yes |
| Place pickup order (pay online or at counter) | Yes | No | No | No | No | No |
| Place delivery order (pay online or on delivery) | No | Yes | No | No | No | No |
| Pay online, retry, see own payments and refunds | Own orders | Own orders | No | No | No | View all |
| Cancel own order inside the window | Yes | Yes | No | No | No | No |
| See live order board | No | No | Yes | Yes | Own assigned only | Monitor all |
| Accept, reject, start preparing, mark ready | No | No | Yes | Yes | No | No |
| Scan QR, hand over, record counter payment | No | No | Yes | Yes | No | No |
| Assign runner, create delivery run | No | No | Yes | Yes | No | No |
| Verify OTP, record delivery payment, mark DELIVERY\_FAILED | No | No | Yes | No | Own assigned only | No |
| Cancel with reason at PLACED or ACCEPTED | No | No | Yes | Yes (if setting allows) | No | Yes |
| Cancel with reason at PREPARING | No | No | Yes | No | No | Yes |
| Edit menu, prices, photos, slot capacity | No | No | Yes | No | No | Yes |
| Toggle availability, pause new orders, open or close outlet | No | No | Yes | Yes | No | Yes |
| Waive a payment | No | No | Yes | No | No | Yes |
| Request a discretionary refund | No | No | Yes | No | No | No |
| Approve discretionary or partial refund, retry failed refund | No | No | No | No | No | Yes |
| Status corrections | No | No | Three listed cases | No | No | Any, with reason |
| Manage outlet staff | No | No | Own outlet | No | No | Yes |
| Users, outlets, staffroom locations, settings, reconciliation, audit log | No | No | No | No | No | Yes |

### Secrets: what lives where

| Secret or key | Frontend (public) | Backend `.env` only |
| --- | --- | --- |
| Supabase project URL and publishable key | Yes (safe; it can only sign in and read public images) | Yes |
| Database connection string (with password) | Never | Yes |
| Supabase secret key (admin API, storage uploads) | Never | Yes |
| Payment webhook signing secret | Never | Yes |
| Internal jobs token (for scheduled jobs) | Never | Yes |

### Locking down Supabase's automatic API

Supabase can expose tables directly to browsers through its Data API. We do not use that, so we close it: all app tables live in a private `app` schema that is not exposed, row level security is switched on for every table with no policies (deny by default), and grants to the `anon` and `authenticated` roles are revoked. FastAPI connects with the database password over a normal Postgres connection (the session pooler), so it is unaffected. Even a leaked publishable key cannot read a single order.

## Database overview

The schema centres on `orders`: everything a customer buys points to it, and every payment, refund and status change points back to it. The two diagrams show the core; the table below lists every relationship, including the smaller tables left out of the pictures.

*Diagram: Every order hangs off a customer, a slot and its items (ER diagram 1 · ordering core, 8 tables)*

Ordering core; arrows point from the table holding the foreign key (many) to the table it references (one)\
users · id, role, status, roll\_number\
outlets · id, name, is\_open, is\_demo\
menu\_items · outlet\_id, price\_paise\
slots · outlet\_id, capacity\
staffroom\_locations · block, floor, room\
order\_status\_history · order\_id, to\_status, kind\
orders · status, payment\_status, total\
order\_items · order\_id, menu\_item\_id\
customer\_id\
slot\_id\
outlet\_id\
delivery only

`orders` also references `outlets` directly (outlet\_id) and `delivery_runs` (optional); both are listed below.

*Diagram: Every payment and refund traces back to one order (ER diagram 2 · payments, refunds and reconciliation, 9 tables)*

Solid arrows are foreign keys; dashed lines are matches by ID with a separate system (no foreign key)\
sim schema: the simulated gateway's own records\
offline\_payments · order\_id (one per order)\
orders · method, payment\_status\
webhook\_events · unique provider + event\_id\
payment\_attempts · order\_id, status, amount\
refunds · order\_id, attempt\_id, kind\
sim.payments · merchant\_reference, amount\
sim.refunds · sim\_payment\_id, amount\
reconciliation\_issues · run\_id, issue\_type, status\
reconciliation\_runs · started\_at, summary\
by ID\
by merchant\_reference\
order\_id

Our records and the simulated gateway's records are linked only by IDs, never by foreign keys, because in real life they live in two different companies' systems. Reconciliation compares them.

### Every relationship

All foreign keys use `ON DELETE RESTRICT`: nothing that history depends on can be deleted.

| Child column | References | Cardinality | Required |
| --- | --- | --- | --- |
| users.id | auth.users.id | One to one | Yes |
| users.approved\_by | users | Many to one | No |
| vendor\_staff.user\_id | users | One to one | Yes |
| vendor\_staff.outlet\_id | outlets | Many to one | Yes |
| faculty\_profiles.user\_id | users | One to one | Yes |
| faculty\_profiles.default\_location\_id | staffroom\_locations | Many to one | No |
| menu\_categories.outlet\_id | outlets | Many to one | Yes |
| menu\_items.outlet\_id | outlets | Many to one | Yes |
| menu\_items.category\_id | menu\_categories | Many to one | Yes |
| slots.outlet\_id | outlets | Many to one | Yes |
| delivery\_runs.outlet\_id, slot\_id | outlets, slots | Many to one | Yes |
| delivery\_runs.runner\_id, created\_by | users | Many to one | Yes |
| orders.customer\_id | users | Many to one | Yes |
| orders.outlet\_id | outlets | Many to one | Yes |
| orders.slot\_id | slots | Many to one | Yes |
| orders.staffroom\_location\_id | staffroom\_locations | Many to one | Delivery only |
| orders.delivery\_run\_id | delivery\_runs | Many to one | No |
| order\_items.order\_id | orders | Many to one | Yes |
| order\_items.menu\_item\_id | menu\_items | Many to one | Yes |
| order\_status\_history.order\_id | orders | Many to one | Yes |
| order\_status\_history.actor\_id | users | Many to one | No (system rows) |
| payment\_attempts.order\_id | orders | Many to one | Yes |
| offline\_payments.order\_id | orders | One to one | Yes |
| offline\_payments.recorded\_by | users | Many to one | Yes |
| refunds.order\_id | orders | Many to one | Yes |
| refunds.payment\_attempt\_id | payment\_attempts | Many to one | Not for OFFLINE\_RETURN |
| refunds.requested\_by, approved\_by | users | Many to one | No |
| reconciliation\_issues.run\_id | reconciliation\_runs | Many to one | Yes |
| reconciliation\_issues.order\_id, payment\_attempt\_id, refund\_id | orders, payment\_attempts, refunds | Many to one | No |
| reconciliation\_issues.resolved\_by | users | Many to one | No |
| offline\_day\_closes.outlet\_id, closed\_by | outlets, users | Many to one | Yes |
| settings.outlet\_id | outlets | Many to one | No (empty = platform-wide) |
| settings.approved\_by, updated\_by | users | Many to one | No |
| audit\_log.actor\_id | users | Many to one | No (system actions) |
| notifications.user\_id | users | Many to one | Yes |
| notifications.order\_id | orders | Many to one | No |
| sim.refunds.sim\_payment\_id | sim.payments | Many to one | Yes |

No foreign keys by design: `webhook_events` (matched to attempts by provider payment ID), `outbox_events` and `job_runs` (technical logs), and `audit_log.entity_id` (it can point at any table, so it stores a type and an ID).

## Table definitions

The schema has 24 tables in the private `app` schema plus 2 in a separate `sim` schema that plays the role of the payment gateway's own records. Every Phase 0 rule that can be protected by the database is protected by a constraint here; the rest is enforced in the FastAPI service layer.

### Conventions

- **Keys:** UUID primary keys (`gen_random_uuid()`), except append-only logs, which use a growing `bigint` identity.
- **Time:** every timestamp is `timestamptz` stored in UTC and shown in IST.
- **Money:** whole paise in `integer` columns ending in `_paise` (₹12.50 is 1250). Never floating point.
- **Audit columns:** `created_at` and `updated_at` on every table, `updated_at` maintained by a trigger.
- **No hard deletes** of anything an order points to: menu items, outlets, locations and users are archived or deactivated instead.
- **DEMO labels:** `is_demo boolean` on users, outlets, menu items and staffroom locations, shown as a DEMO badge in every portal.
- **Enums:** Postgres enum types for fixed lists (statuses, roles). Adding a value later needs a migration, which is acceptable because Phase 0 fixed these lists.

### Enum types

| Enum | Values |
| --- | --- |
| user\_role | STUDENT, FACULTY, VENDOR, ADMIN |
| user\_status | PENDING\_APPROVAL, ACTIVE, DEACTIVATED |
| staff\_permission | OWNER, COUNTER, RUNNER |
| fulfilment\_type | PICKUP, DELIVERY |
| payment\_method | ONLINE, PAY\_AT\_COUNTER, PAY\_ON\_DELIVERY |
| order\_status | AWAITING\_PAYMENT, PAYMENT\_EXPIRED, PLACED, ACCEPTED, REJECTED, EXPIRED, CANCELLED, PREPARING, READY, COLLECTED, NO\_SHOW, OUT\_FOR\_DELIVERY, DELIVERED, DELIVERY\_FAILED |
| payment\_status | PENDING, FAILED, EXPIRED, PAID, UNPAID, REFUND\_PENDING, REFUNDED, PARTIALLY\_REFUNDED, REFUND\_FAILED, WAIVED, NOT\_DUE |
| attempt\_status | CREATED, PENDING, SUCCEEDED, FAILED, EXPIRED, CANCELLED |
| offline\_method | CASH, UPI\_DIRECT |
| refund\_kind | AUTOMATIC, DISCRETIONARY, LATE\_PAYMENT, DUPLICATE\_CHARGE, OFFLINE\_RETURN |
| refund\_status | REQUESTED, REJECTED, PENDING, SUCCEEDED, FAILED |
| history\_kind | NORMAL, SYSTEM, CORRECTION |
| payment\_mode | SIMULATED, LIVE |
| outbox\_status | PENDING, PROCESSING, DONE, FAILED |
| issue\_status | OPEN, RESOLVED |

### Identity and staff

**users** (one row per Supabase Auth account)

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key; foreign key to `auth.users.id` (Supabase's own table) |
| role | user\_role | Not null |
| status | user\_status | Not null; students start PENDING\_APPROVAL |
| full\_name | text | Not null |
| email | text | Not null, unique (lower-cased) |
| phone | text | Optional |
| roll\_number | text | Unique; required when role = STUDENT (check constraint) |
| employee\_id | text | Unique; optional for faculty |
| needs\_review | boolean | Default false; set when the no-show review threshold is reached |
| is\_demo | boolean | Default false |
| approved\_by, approved\_at | uuid → users, timestamptz | Optional |

**vendor\_staff** (extra facts for VENDOR users)

| Column | Type | Rules |
| --- | --- | --- |
| user\_id | uuid → users | Primary key (one outlet per vendor account) |
| outlet\_id | uuid → outlets | Not null |
| permission | staff\_permission | Not null |
| is\_active | boolean | Default true |

**faculty\_profiles**

| Column | Type | Rules |
| --- | --- | --- |
| user\_id | uuid → users | Primary key |
| default\_location\_id | uuid → staffroom\_locations | Optional |

### Outlets and menu

**outlets**

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key |
| name | text | Not null, unique |
| opens\_at, closes\_at | time | Not null; closes\_at after opens\_at |
| is\_open | boolean | Default false (owner opens each day) |
| orders\_paused | boolean | Default false |
| is\_active | boolean | Default true (archived outlets stay for history) |
| is\_demo | boolean | Default true until approval |

**menu\_categories**

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key |
| outlet\_id | uuid → outlets | Not null |
| name | text | Not null; unique per outlet |
| sort\_order | integer | Default 0 |

**menu\_items**

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key |
| outlet\_id | uuid → outlets | Not null |
| category\_id | uuid → menu\_categories | Not null; must belong to the same outlet (checked in service) |
| name, description | text | Name not null; unique per outlet among non-archived items |
| price\_paise | integer | Not null, greater than 0 |
| is\_veg | boolean | Not null |
| prep\_minutes | integer | Not null, between 1 and 120 |
| pickup\_only | boolean | Default false (cannot be delivered) |
| is\_available | boolean | Default true (sold-out toggle) |
| is\_archived | boolean | Default false (instead of deleting) |
| image\_path | text | Optional; path in the Supabase Storage bucket |
| is\_demo | boolean | Default true until approval |

### Slots and delivery

**slots** (generated each day from outlet hours and the slot-length setting)

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key |
| outlet\_id | uuid → outlets | Not null |
| fulfilment\_type | fulfilment\_type | Not null |
| starts\_at, ends\_at | timestamptz | Not null; ends after it starts; unique (outlet, type, starts\_at) |
| order\_cutoff\_at | timestamptz | Not null; for delivery = start minus the cutoff setting |
| capacity | integer | Not null, at least 0; copied from the outlet's orders-per-slot setting, editable by the owner |
| is\_closed | boolean | Default false |

**staffroom\_locations**

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key |
| name, block, floor, room | text | Not null; unique (block, floor, room) |
| is\_active | boolean | Default true; disabled locations stay on old orders |
| is\_demo | boolean | Default true until the college provides the list |

**delivery\_runs**

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key |
| outlet\_id | uuid → outlets | Not null |
| slot\_id | uuid → slots | Not null |
| runner\_id | uuid → users | Not null; must be active RUNNER or OWNER staff of the same outlet |
| created\_by | uuid → users | Not null |
| departed\_at, finished\_at | timestamptz | Optional |

### Orders

**orders** (the heart of the system)

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key |
| order\_number | text | Not null, unique; human-friendly, for example `SE-20261215-0042` |
| customer\_id | uuid → users | Not null |
| outlet\_id | uuid → outlets | Not null |
| slot\_id | uuid → slots | Not null; slot must belong to the same outlet and fulfilment type (checked in service) |
| fulfilment\_type | fulfilment\_type | Not null |
| staffroom\_location\_id | uuid → staffroom\_locations | Required when DELIVERY, empty when PICKUP (check constraint) |
| payment\_method | payment\_method | Not null; PICKUP allows ONLINE or PAY\_AT\_COUNTER, DELIVERY allows ONLINE or PAY\_ON\_DELIVERY (check constraint) |
| status | order\_status | Not null |
| payment\_status | payment\_status | Not null; separate from status |
| subtotal\_paise, delivery\_fee\_paise, total\_paise | integer | Not null; total = subtotal + fee and greater than 0 (check constraint) |
| hold\_expires\_at | timestamptz | Required for ONLINE orders, empty otherwise (check constraint) |
| vendor\_response\_due\_at | timestamptz | Set when the order becomes PLACED |
| pickup\_deadline\_at | timestamptz | Slot end plus grace period (pickup), or fallback deadline after DELIVERY\_FAILED |
| policy\_snapshot | jsonb | Not null; the settings in force when the order was created (hold, grace, cancellation window, deadlines) |
| pickup\_token | text | Unique; long random value shown as the QR, only ever returned to the order's owner |
| pickup\_code | text | 4 digits; unique per outlet among active orders (partial unique index) |
| delivery\_otp | text | 4 digits, DELIVERY only; returned only to the faculty member, never to vendor endpoints |
| otp\_failed\_attempts | integer | Default 0; locks at the OTP-attempts setting |
| delivery\_run\_id | uuid → delivery\_runs | Optional |
| idempotency\_key | text | Not null; unique per customer |
| cancel\_reason | text | Required when status is CANCELLED or REJECTED (check constraint) |
| placed\_at, accepted\_at, preparing\_at, ready\_at, completed\_at | timestamptz | Set by the state machine; used for analytics |

**order\_items** (prices copied at the moment of ordering)

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key |
| order\_id | uuid → orders | Not null |
| menu\_item\_id | uuid → menu\_items | Not null |
| item\_name | text | Not null; copy of the name at order time |
| unit\_price\_paise | integer | Not null, greater than 0 |
| quantity | integer | Not null, at least 1 (the maximum comes from settings) |
| line\_total\_paise | integer | Not null; equals unit price times quantity (check constraint) |
|  |  | Unique (order\_id, menu\_item\_id) |

**order\_status\_history** (append-only)

| Column | Type | Rules |
| --- | --- | --- |
| id | bigint identity | Primary key |
| order\_id | uuid → orders | Not null |
| from\_status, to\_status | order\_status | from is empty for the first row |
| kind | history\_kind | NORMAL, SYSTEM (jobs) or CORRECTION |
| actor\_id | uuid → users | Empty for SYSTEM rows |
| reason | text | Required for CORRECTION, cancellations and rejections |
| created\_at | timestamptz | Not null |

A trigger rejects every UPDATE and DELETE on this table, so history can only grow.

### Payments

**payment\_attempts** (one row per online try)

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key |
| order\_id | uuid → orders | Not null |
| mode | payment\_mode | Not null; SIMULATED until LIVE is unlocked |
| provider | text | Not null; `simulator` now, the gateway's name later |
| provider\_payment\_id | text | Unique; the gateway's ID for this payment |
| amount\_paise | integer | Not null; must equal the order total (checked in service) |
| currency | text | Not null, `INR` |
| status | attempt\_status | Not null |
| idempotency\_key | text | Not null, unique |
| failure\_reason | text | Optional |
| expires\_at, completed\_at | timestamptz | expires\_at = the order's hold expiry |
|  |  | **Partial unique index: at most one CREATED or PENDING attempt per order** |

**offline\_payments** (cash or UPI handed directly to the canteen)

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key |
| order\_id | uuid → orders | Not null, unique (one per order) |
| method | offline\_method | CASH or UPI\_DIRECT |
| channel | text | COUNTER or DELIVERY (check constraint) |
| amount\_paise | integer | Not null; equals the order total |
| recorded\_by | uuid → users | Not null; vendor staff of the order's outlet |
| recorded\_at | timestamptz | Not null |

**refunds**

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | Primary key |
| order\_id | uuid → orders | Not null |
| payment\_attempt\_id | uuid → payment\_attempts | Required except for OFFLINE\_RETURN |
| kind | refund\_kind | Not null |
| status | refund\_status | REQUESTED (owner request) → REJECTED, or PENDING → SUCCEEDED or FAILED |
| amount\_paise | integer | Not null, greater than 0 |
| reason | text | Not null |
| requested\_by, approved\_by | uuid → users | Empty for automatic refunds |
| provider\_refund\_id | text | Unique |
| idempotency\_key | text | Not null, unique |
| attempts | integer | Default 0; for retries after REFUND\_FAILED |

The total of refunds that are not REJECTED or FAILED can never exceed the amount actually paid. The service checks this while holding a lock on the order, and reconciliation re-checks it daily.

**webhook\_events** (every webhook ever received)

| Column | Type | Rules |
| --- | --- | --- |
| id | bigint identity | Primary key |
| provider | text | Not null |
| event\_id | text | Not null; **unique (provider, event\_id)**, so the same event is processed once |
| event\_type | text | Not null, for example `payment.succeeded` |
| signature\_valid | boolean | Not null; invalid ones are stored and ignored |
| payload | jsonb | Not null |
| received\_at, processed\_at | timestamptz | processed\_at empty until handled |
| processing\_error | text | Optional |

### Reconciliation

| Table | Columns | Rules |
| --- | --- | --- |
| reconciliation\_runs | id, started\_at, finished\_at, status, summary (jsonb) | One row per daily or on-demand run |
| reconciliation\_issues | id, run\_id → reconciliation\_runs, order\_id, payment\_attempt\_id, refund\_id (all optional), issue\_type, details (jsonb), status (issue\_status), resolved\_by, resolution\_note, resolved\_at | Types: GATEWAY\_PAID\_NOT\_RECORDED, RECORDED\_NOT\_AT\_GATEWAY, AMOUNT\_MISMATCH, DUPLICATE\_CHARGE, REFUND\_STUCK, OVER\_REFUNDED, OFFLINE\_COUNT\_MISMATCH; a resolution note is required to resolve |
| offline\_day\_closes | id, outlet\_id → outlets, business\_date, counted\_cash\_paise, counted\_upi\_paise, recorded\_cash\_paise, recorded\_upi\_paise, closed\_by, note | Unique (outlet\_id, business\_date) |

### Platform

| Table | Columns | Rules |
| --- | --- | --- |
| settings | id, key, outlet\_id (empty = platform-wide), value (jsonb), value\_type, min\_value, max\_value, allowed\_values, requires\_approval\_from, approved\_by, approved\_at, approval\_reference, updated\_by | Unique (key, outlet\_id), with empty outlet treated as equal; every update writes the audit log |
| audit\_log | id (bigint), actor\_id, actor\_role, action, entity\_type, entity\_id, before (jsonb), after (jsonb), reason, request\_id, created\_at | Append-only (trigger blocks UPDATE and DELETE) |
| outbox\_events | id (bigint), event\_type, payload (jsonb), status (outbox\_status), attempts, next\_attempt\_at, last\_error, created\_at, processed\_at | Written in the same transaction as the change that needs it |
| notifications | id, user\_id → users, order\_id → orders, type, title, body, read\_at | In-app alerts only in the MVP |
| job\_runs | id, job\_name, started\_at, finished\_at, status, details (jsonb) | Lets the admin see that scheduled jobs are actually running |

### Simulated gateway (`sim` schema)

The simulator keeps its own records, exactly as a real gateway would, so reconciliation compares two independent sources.

| Table | Columns | Rules |
| --- | --- | --- |
| sim.payments | id, merchant\_reference (our attempt idempotency key), amount\_paise, currency, status (CREATED, SUCCEEDED, FAILED), created\_at, completed\_at | Never written by our app code, only by the simulator module |
| sim.refunds | id, sim\_payment\_id → sim.payments, amount\_paise, status (PENDING, SUCCEEDED, FAILED), created\_at, completed\_at | Refund total per payment cannot exceed its amount |

## Indexes, concurrency and data integrity

Indexes follow the questions the app asks most often; locks and unique indexes make sure two simultaneous requests can never break a Phase 0 rule.

### Indexes

| Index | Serves |
| --- | --- |
| orders (outlet\_id, status, slot\_id) | Vendor live board: open orders of my outlet by slot |
| orders (customer\_id, created\_at desc) | Customer order history |
| orders (slot\_id, status) | Counting slot capacity |
| orders (status, hold\_expires\_at) where status = AWAITING\_PAYMENT | Job: expire payment holds |
| orders (status, vendor\_response\_due\_at) where status = PLACED | Job: expire unanswered orders |
| orders (status, pickup\_deadline\_at) where status in (READY, DELIVERY\_FAILED) | Job: NO\_SHOW deadlines |
| unique orders (outlet\_id, pickup\_code) where status in active states | Pickup code lookup without clashes |
| unique orders (pickup\_token) | QR scan lookup |
| unique orders (customer\_id, idempotency\_key) | Duplicate order protection |
| orders (delivery\_run\_id) | Runner's assigned orders |
| unique payment\_attempts (order\_id) where status in (CREATED, PENDING) | One active payment attempt per order |
| payment\_attempts (order\_id), refunds (order\_id), order\_items (order\_id), order\_status\_history (order\_id, created\_at) | Order detail pages |
| unique webhook\_events (provider, event\_id) | Process each webhook once |
| refunds (status, created\_at) | Refund retries and admin refund list |
| outbox\_events (status, next\_attempt\_at) | Outbox worker |
| menu\_items (outlet\_id, category\_id) where not is\_archived | Menu page |
| slots (outlet\_id, fulfilment\_type, starts\_at) | Checkout slot picker (unique) |
| audit\_log (entity\_type, entity\_id, created\_at) | History of one order, user or setting |
| notifications (user\_id, read\_at) | Unread alerts |

Every foreign key column also gets an index: Postgres does not create these automatically.

### The four concurrency rules

1. **Slot capacity.** Placing an order runs in one transaction: lock the slot row (`SELECT ... FOR UPDATE`), count orders in that slot that are PLACED or later and not closed, plus AWAITING\_PAYMENT orders whose hold has not expired, compare with capacity, then insert. A second request for the same slot waits for the lock and then sees the updated count. The count only includes *unexpired* holds, so a stale hold can never block a slot even if the expiry job is late.
2. **Order changes.** Every status change locks the order row first, re-reads its status, asks the state machine whether the change is allowed, then writes the new status, the history row, any audit row and any outbox event, all in one transaction. Two staff pressing buttons at once cannot both succeed.
3. **Payments.** A webhook locks the order row before applying its effect. Combined with the unique `event_id`, a webhook delivered twice, or a webhook racing the expiry job, always ends in exactly one result.
4. **Refunds.** Creating a refund locks the order, sums existing refunds, and refuses anything that would exceed the amount paid.

### Integrity rules held by the database itself

- Check constraints: delivery orders have a location and pickup orders do not; payment method matches fulfilment type; totals add up; quantities and prices are positive; online orders have a hold expiry; cancelled or rejected orders have a reason; students have a roll number.
- Unique constraints: email, roll number, order number, idempotency keys, provider IDs, webhook event IDs, one offline payment per order, one day-close per outlet per day.
- Foreign keys with `ON DELETE RESTRICT` everywhere: nothing an order refers to can be deleted, only archived.
- Append-only triggers on order\_status\_history and audit\_log.

### Integrity rules held by the service layer

Some rules span several tables or depend on settings, so they live in Python and are covered by tests: slot and category belong to the order's outlet; vendor staff act only within their outlet; quantity is within the setting's maximum; COLLECTED or DELIVERED only when payment is PAID or WAIVED; refund totals; and every transition allowed by the state machine.

## State machines in code and database

The approved Phase 0 transition table becomes one Python module, and every status change in the whole system goes through a single function. No endpoint ever writes `order.status = ...` directly.

### How the order state machine is coded

- `domain/order_states.py` holds a table of allowed transitions: for each (from, to) pair, which actors may trigger it (customer, owner, counter, runner, admin, system) and which guard must pass (for example "payment is PAID or WAIVED" for COLLECTED, "inside the customer cancellation window" for customer cancellation).
- `services/orders.py` has one entry point, `transition(order_id, to_status, actor, reason, kind)`. It locks the order row, checks the table and guard, writes the new status, the matching timestamp, an order\_status\_history row, the payment status change (below), outbox events and notifications, all in one transaction.
- Status corrections use the same function with `kind=CORRECTION`, and a separate, much smaller table of allowed corrections (the four approved cases) with their own actor rules. A correction never touches payment status.
- A table-driven test tries all 14 × 14 status pairs for every actor and checks that exactly the approved ones succeed. This test is our proof that the code matches Phase 0.

### Where order and payment meet

Payment status changes only as a result of the events below; each row happens inside one transaction.

| Event | Order status | Payment status | Side effects (same transaction) |
| --- | --- | --- | --- |
| Online order created | (new) to AWAITING\_PAYMENT | (new) to PENDING | Slot place held until hold\_expires\_at; payment attempt created |
| Offline order created | (new) to PLACED | (new) to UNPAID | Appears on vendor board |
| Online attempt fails | Stays AWAITING\_PAYMENT | PENDING to FAILED | Customer may retry inside the hold (back to PENDING, new attempt) |
| Payment verified, hold still active | AWAITING\_PAYMENT to PLACED | PENDING or FAILED to PAID | vendor\_response\_due\_at set; appears on vendor board |
| Hold ends without verified payment | AWAITING\_PAYMENT to PAYMENT\_EXPIRED | to EXPIRED | Slot place released; open attempt marked EXPIRED; customer notified |
| Customer abandons checkout | AWAITING\_PAYMENT to CANCELLED | to EXPIRED | Slot place released; open attempt CANCELLED |
| Payment verified after PAYMENT\_EXPIRED or CANCELLED | Unchanged | to PAID, then REFUND\_PENDING | Outbox: full refund, kind LATE\_PAYMENT |
| Second successful charge on an already paid order | Unchanged | Unchanged (stays PAID) | Outbox: refund of the extra charge, kind DUPLICATE\_CHARGE; reconciliation issue opened |
| Rejected, expired, or cancelled with payment PAID | to REJECTED, EXPIRED or CANCELLED | PAID to REFUND\_PENDING | Outbox: full refund, kind AUTOMATIC |
| Rejected, expired, or cancelled with payment UNPAID | to REJECTED, EXPIRED or CANCELLED | UNPAID to NOT\_DUE | None |
| Handover, online-paid | READY or DELIVERY\_FAILED to COLLECTED; OUT\_FOR\_DELIVERY to DELIVERED | Stays PAID | None |
| Handover, offline | Same as above | UNPAID to PAID | offline\_payments row with method and recorder |
| Payment waived | Unchanged | UNPAID to WAIVED | Audit log with reason |
| NO\_SHOW, online-paid | to NO\_SHOW | Stays PAID | No-show count checked against the review threshold |
| NO\_SHOW, offline | to NO\_SHOW | UNPAID to NOT\_DUE | Same check |
| Discretionary refund approved | Unchanged | PAID to REFUND\_PENDING | Outbox: refund, kind DISCRETIONARY |
| Gateway confirms refund | Unchanged | REFUND\_PENDING to REFUNDED (full) or PARTIALLY\_REFUNDED (part) | Customer notified |
| Gateway refund fails | Unchanged | REFUND\_PENDING to REFUND\_FAILED | Admin alerted; retry returns it to REFUND\_PENDING |
| Offline money returned by the canteen | Unchanged | Stays PAID; refunds row kind OFFLINE\_RETURN, SUCCEEDED | Audit log; shown in payment report |

### Payment status rules in one sentence each

- PAID is set only by a verified webhook, a server-side status check with the gateway, or an offline payment recorded at handover.
- The order cannot reach COLLECTED or DELIVERED unless payment is PAID or WAIVED.
- Refund-related statuses only follow a PAID online payment; offline returns are recorded as refunds but leave the order PAID.
- EXPIRED and NOT\_DUE mean nothing was ever owed or charged.

## Simulated payment gateway, webhooks, refunds and reconciliation

The app talks to payments through one Python interface. Today a built-in simulator implements it; after approval a real gateway implements the same interface, and nothing else in the app changes.

### The gateway interface

| Operation | What it does |
| --- | --- |
| `create_payment(attempt)` | Registers a payment for the exact order total; returns the provider's payment ID and a checkout URL |
| `fetch_payment(provider_payment_id)` | Asks the gateway for the true status (used when a webhook is late) |
| `create_refund(provider_payment_id, amount, idempotency_key)` | Starts a refund; calling twice with the same key never refunds twice |
| `verify_webhook(headers, raw_body)` | Checks the signature and returns a parsed event, or rejects it |
| `list_transactions(day)` | Returns the gateway's own payments and refunds for reconciliation |

### How the simulator behaves

- It exists only while the payment mode is SIMULATED, and every screen it shows carries a large **SIMULATED — no real money** banner.
- The checkout page (a frontend route) offers buttons: **Succeed**, **Fail**, **Succeed but deliver the webhook late** (after a chosen delay), **Deliver the webhook twice**, and **Charge twice**. These let us demonstrate every payment edge case from Phase 0 on demand.
- It writes its own records to `sim.payments` and `sim.refunds`, like a real gateway's database, then sends a signed webhook over HTTP to our own webhook endpoint.
- Signatures: HMAC-SHA256 of the raw request body with a secret from `.env`, plus a timestamp header; events older than 5 minutes are rejected to stop replays.
- Refunds can be set to succeed or fail, so REFUND\_FAILED and admin retries can be demonstrated too.

### Online payment flow, step by step

1. Customer chooses Pay online and taps Place order (with an idempotency key). FastAPI locks the slot, checks capacity, creates the order (AWAITING\_PAYMENT, payment PENDING), the payment attempt and the hold, then calls `create_payment`.
2. The browser is sent to the checkout URL (the simulator page now, the gateway page later).
3. The gateway sends a webhook to `POST /api/v1/webhooks/payments`.
4. FastAPI handles the webhook: verify signature and timestamp; store the event (a duplicate `event_id` returns 200 and stops); lock the order; find the attempt by provider ID; check amount and currency against the stored total; apply the event through the state machine; mark the event processed; commit; return 200. Any error rolls back and returns 500, so the gateway retries later.
5. Meanwhile the browser lands on a return page that shows "Confirming payment" and polls `GET /api/v1/orders/{id}` until the server's status changes. The return page never changes any status.
6. If no webhook arrives, the scheduled job calls `fetch_payment` for attempts still PENDING after 2 minutes, again just before the hold ends and once after it ends, and applies the true status the same way.

### Refund flow

1. Any event that needs a refund (rejection, cancellation, late or duplicate payment, approved discretionary refund) writes an outbox event in the same transaction as the status change.
2. The outbox worker creates the refunds row (status PENDING, with its own idempotency key) and calls `create_refund`.
3. The gateway's refund webhook sets SUCCEEDED or FAILED; the order's payment status becomes REFUNDED, PARTIALLY\_REFUNDED or REFUND\_FAILED.
4. Failed calls are retried with growing delays (1, 5, 15, 60 minutes). After the last retry the refund is REFUND\_FAILED and the admin is alerted; the admin's Retry button starts the same flow again with the same idempotency key, so a refund can never be paid twice.

### Reconciliation

A daily job (and an admin button) compares our records with the gateway's records for that day and opens one reconciliation issue per problem:

| Issue | Meaning | Typical fix |
| --- | --- | --- |
| GATEWAY\_PAID\_NOT\_RECORDED | Gateway says paid, we do not | Fetch status and apply it (usually a lost webhook) |
| RECORDED\_NOT\_AT\_GATEWAY | We say paid, gateway does not | Investigate; never happens if only webhooks set PAID |
| AMOUNT\_MISMATCH | Amounts differ | Investigate; the order is not handed over until resolved |
| DUPLICATE\_CHARGE | Two successful charges for one order | Confirm the automatic refund went through |
| REFUND\_STUCK | Refund PENDING too long | Fetch status or retry |
| OVER\_REFUNDED | Refunds exceed the paid amount | Investigate; should be impossible |
| OFFLINE\_COUNT\_MISMATCH | Owner's end-of-day cash or UPI count differs from recorded offline payments | Owner explains in a note |

An issue is resolved only with a written note, and the resolution is audit-logged.

### The LIVE lock

Switching from SIMULATED to LIVE needs three things at once: the admin has recorded the college and vendor approval on the online-payments setting, the server's environment variable `LIVE_PAYMENTS_ALLOWED=true` is set, and real gateway keys are configured. Missing any one keeps the app in SIMULATED mode.

## Background jobs and configurable settings

Time-based rules (holds, timeouts, deadlines) run as small, repeatable jobs written in Python. They are triggered from outside so they keep running even when nobody has the app open, and every rule also checks itself when an order is read, so a late job can never produce a wrong answer.

### Jobs

| Job | Runs | What it does |
| --- | --- | --- |
| verify\_pending\_payments | Every minute | Calls `fetch_payment` for online attempts still PENDING after 2 minutes, just before and just after hold expiry |
| expire\_payment\_holds | Every minute | AWAITING\_PAYMENT past hold\_expires\_at becomes PAYMENT\_EXPIRED (after one last status check) |
| expire\_unanswered\_orders | Every minute | PLACED past vendor\_response\_due\_at becomes EXPIRED; online-paid gets a refund outbox event |
| mark\_no\_shows | Every minute | READY pickup orders and DELIVERY\_FAILED orders past pickup\_deadline\_at become NO\_SHOW; checks the no-show review threshold |
| process\_outbox | Every minute, and right after any request that wrote an event | Runs refunds and notifications with retries |
| generate\_slots | Daily, early morning IST | Creates the next two days of pickup and delivery slots from outlet hours and settings |
| reconcile\_payments | Daily, late evening IST | Runs reconciliation and opens issues |

### How the jobs are triggered

- **Deployed:** Supabase Cron (the pg\_cron extension, included on the free plan) calls `POST /internal/jobs/tick` every minute through the pg\_net extension, with a secret token kept in Supabase Vault. Supabase recommends no more than 8 cron jobs running at once and each under 10 minutes; we use one short tick. These calls create regular database activity, but they are not a guaranteed way to stop a free project from pausing; Supabase decides what counts as activity. We monitor each project's activity and restore a paused project manually from the dashboard.
- **On your laptop:** Supabase cannot reach `localhost`, so a small loop inside FastAPI (switched on by `JOBS_LOCAL_LOOP=true` in `.env`) calls the same tick function every minute.
- **Safety:** every job is idempotent (safe to run twice), claims rows with `SELECT ... FOR UPDATE SKIP LOCKED` so two runs never process the same order, and writes a job\_runs row so the admin can see it ran.
- **Self-checks:** capacity counts only unexpired holds, and reading an order whose hold or deadline has passed applies that transition immediately. Jobs make things tidy; correctness never depends on their timing.

### Settings: how they work

- One `settings` table holds every Phase 0 setting, platform-wide or per outlet, with its type, allowed range, demo default and approval fields.
- `services/settings.py` reads them with a 30-second cache and validates every change against the allowed range or options; anything outside is refused with a clear error.
- Every change writes the audit log with the old and new values and a reason.
- When an order is created, the settings it depends on are copied into `orders.policy_snapshot`, so a later change applies to new orders only (approved Phase 0 rule).
- Recording an approval (who, when, reference) clears the DEMO DEFAULT badge; LIVE payments additionally need the triple lock described above.

### The 18 approved settings and their keys

| Key | Scope | Demo default |
| --- | --- | --- |
| `payment.hold_minutes` | Platform | 10 (range 5 to 15, never past slot cutoff) |
| `delivery.failed_collection_deadline_minutes` | Platform | 60, or outlet closing if sooner (range 15 to 120) |
| `vendor.response_timeout_minutes` | Platform | 5 (range 2 to 15) |
| `pickup.grace_minutes` | Platform | 15 (range 5 to 30) |
| `slots.length_minutes` | Platform | 15 (range 10 to 30) |
| `delivery.cutoff_minutes` | Platform | 30 (range 15 to 60) |
| `delivery.runner_wait_minutes` | Platform | 10 (range 5 to 15) |
| `outlet.orders_per_slot` | Outlet (owner or admin) | 20 (range 1 to 100) |
| `order.max_item_quantity` | Platform | 5 (range 1 to 20) |
| `delivery.otp_max_attempts` | Platform | 5 (range 3 to 10) |
| `delivery.fee_paise` | Platform | 0 (fixed at 0 during the pilot) |
| `payment.late_payment_policy` | Platform | AUTO\_FULL\_REFUND (only option in MVP) |
| `refund.online_no_show_policy` | Platform | NONE (options NONE, PARTIAL, FULL) |
| `order.customer_cancel_window` | Platform | PLACED\_AND\_ACCEPTED (options PLACED\_ONLY, PLACED\_AND\_ACCEPTED) |
| `outlet.counter_staff_can_cancel` | Outlet (owner or admin) | true (PLACED and ACCEPTED only) |
| `delivery.proxy_collection` | Platform | false |
| `noshow.review_threshold` | Platform | 3 in 30 days (off, or 1 to 10 in 7 to 90 days) |
| `payment.online` | Platform | enabled, mode SIMULATED (LIVE locked) |

## API design

One versioned REST API at `/api/v1`, grouped by who uses it. Actions that change an order's status are explicit verbs (`/accept`, `/handover`) rather than a generic "set status" call, so every action maps to one approved transition and one permission check.

### Conventions

- JSON in and out; money always in paise; times in ISO 8601 UTC.
- `Authorization: Bearer <Supabase access token>` on every endpoint except health, webhooks, internal jobs and the simulator page data.
- `Idempotency-Key` header required on order creation, payment retry, refund creation and handover; a repeated key returns the first result.
- Errors always look like `{"error": {"code": "SLOT_FULL", "message": "...", "details": {...}}}`. Codes are stable so the frontend can show friendly text.
- Status codes: 200 OK, 201 created, 400 invalid input, 401 not signed in, 403 not allowed, 404 not found (or not yours), 409 conflict with current state (for example "order is already READY"), 422 validation error, 429 too many attempts.
- Lists use `?limit=` and a `cursor`, newest first.
- CORS allows only the frontend's own address. Interactive documentation at `/docs` is generated by FastAPI from the same Pydantic schemas.

### Shared (any signed-in user unless noted)

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | Liveness check (no sign-in) |
| GET | `/api/v1/me` | My account: role, status, permission, outlet |
| PATCH | `/api/v1/me` | Update my name or phone |
| POST | `/api/v1/students/register` | First sign-in of a new student: name and roll number; creates a PENDING\_APPROVAL account |
| GET | `/api/v1/outlets` | Outlets with open, paused and hours (DEMO-labelled) |
| GET | `/api/v1/outlets/{id}/menu` | Categories and items with availability |
| GET | `/api/v1/outlets/{id}/slots?type=&date=` | Slots with remaining capacity |
| GET | `/api/v1/staffroom-locations` | Active approved locations (faculty) |
| GET | `/api/v1/settings/public` | Settings the UI must show: cancellation window, hold length, online payments on/off and mode |
| GET, POST | `/api/v1/notifications`, `/api/v1/notifications/{id}/read` | In-app alerts |

### Student and faculty (own orders only)

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/v1/orders/quote` | Validate a cart: server prices, total, eligible slots, pickup-only items for delivery |
| POST | `/api/v1/orders` | Place an order (students PICKUP, faculty DELIVERY); returns the order and, for online payment, the checkout URL |
| GET | `/api/v1/orders` | My order history |
| GET | `/api/v1/orders/{id}` | One order with status, payment and refund status; QR token and code once accepted; delivery OTP for faculty |
| POST | `/api/v1/orders/{id}/cancel` | Cancel inside the window (PLACED or ACCEPTED, per setting); online-paid refunds start automatically |
| POST | `/api/v1/orders/{id}/payments/retry` | New payment attempt inside the hold, on the same order |
| POST | `/api/v1/orders/{id}/reorder` | Returns a fresh cart from a past order (does not place it) |
| PUT | `/api/v1/me/default-location` | Faculty default staffroom |

### Vendor (own outlet only; permission in brackets)

| Method | Path | Purpose |
| --- | --- | --- |
| GET, PATCH | `/api/v1/vendor/outlet` | View; open or close, pause new orders (owner, counter) |
| GET | `/api/v1/vendor/orders?column=&fulfilment=&payment=` | Live board with payment badges (owner, counter) |
| GET | `/api/v1/vendor/orders/{id}` | Order detail, never including the delivery OTP |
| POST | `/api/v1/vendor/orders/{id}/accept`, `/reject`, `/start-preparing`, `/mark-ready` | Board actions (owner, counter) |
| POST | `/api/v1/vendor/orders/{id}/cancel` | Cancel with reason: PLACED or ACCEPTED (owner; counter if the outlet setting allows), PREPARING (owner only) |
| POST | `/api/v1/vendor/pickups/lookup` | Find an order by QR token, pickup code or order number; returns the payment badge (owner, counter) |
| POST | `/api/v1/vendor/orders/{id}/handover` | Hand over at the counter; records cash or UPI if payment is due (owner, counter) |
| GET, POST | `/api/v1/vendor/delivery-runs` | List runs; create a run from READY delivery orders with a runner (owner, counter) |
| POST | `/api/v1/vendor/delivery-runs/{id}/depart` | Orders become OUT\_FOR\_DELIVERY (owner, counter) |
| GET | `/api/v1/vendor/runner/orders` | My assigned deliveries (runner, owner) |
| POST | `/api/v1/vendor/orders/{id}/deliver` | OTP check, records cash or UPI if due, becomes DELIVERED (assigned runner, owner) |
| POST | `/api/v1/vendor/orders/{id}/delivery-failed` | With reason; food returns to counter (assigned runner, owner) |
| POST | `/api/v1/vendor/orders/{id}/waive` | Waive payment with reason (owner) |
| POST | `/api/v1/vendor/orders/{id}/refund-requests` | Request a discretionary refund for admin approval (owner) |
| POST | `/api/v1/vendor/orders/{id}/corrections` | One of the three owner corrections, with reason (owner) |
| PATCH | `/api/v1/vendor/orders/{id}/offline-payment` | Fix cash versus UPI the same day, with reason (owner) |
| GET, POST, PATCH | `/api/v1/vendor/menu/categories`, `/api/v1/vendor/menu/items` | Manage menu (owner); counter may only toggle `is_available` |
| POST | `/api/v1/vendor/menu/items/{id}/archive`, `/image` | Archive an item; upload a photo (resized, stored in Supabase Storage) (owner) |
| GET, PATCH | `/api/v1/vendor/slots` | View slots; change capacity or close a slot (owner) |
| PATCH | `/api/v1/vendor/settings/{key}` | Outlet settings: orders per slot, counter cancellation (owner) |
| GET, POST, PATCH | `/api/v1/vendor/staff` | Invite and manage outlet staff (owner) |
| GET | `/api/v1/vendor/analytics/daily`, `/api/v1/vendor/payments/summary` | Daily analytics (owner); payment summary (owner; counter sees today only) |
| POST | `/api/v1/vendor/day-close` | Record counted cash and UPI for reconciliation (owner) |

### Admin

| Method | Path | Purpose |
| --- | --- | --- |
| GET, POST | `/api/v1/admin/users`, `/api/v1/admin/users/import` | List and filter; invite faculty, vendor staff or admins; import a roll list CSV |
| POST | `/api/v1/admin/users/{id}/approve`, `/deactivate`, `/reactivate`, `/clear-review` | Account lifecycle |
| GET, POST, PATCH | `/api/v1/admin/outlets`, `/api/v1/admin/staffroom-locations` | Outlets and approved locations |
| GET, PATCH | `/api/v1/admin/settings`, `/api/v1/admin/settings/{key}` | All 18 settings with ranges; change with reason |
| POST | `/api/v1/admin/settings/{key}/approval` | Record college or vendor approval (clears DEMO DEFAULT) |
| GET | `/api/v1/admin/orders`, `/api/v1/admin/orders/{id}` | Monitor; full history, payments, refunds and audit |
| POST | `/api/v1/admin/orders/{id}/cancel`, `/corrections` | Force-cancel up to PREPARING; any correction with reason |
| GET | `/api/v1/admin/payments`, `/api/v1/admin/refunds` | Payment and refund lists with filters |
| POST | `/api/v1/admin/refund-requests/{id}/approve`, `/reject` | Decide owner requests, choosing full or partial |
| POST | `/api/v1/admin/orders/{id}/refunds`, `/api/v1/admin/refunds/{id}/retry` | Admin-initiated refund; retry a failed refund |
| GET, POST | `/api/v1/admin/reconciliation/runs`, `/api/v1/admin/reconciliation/issues`, `/issues/{id}/resolve` | Run reconciliation; resolve issues with a note |
| GET | `/api/v1/admin/reports/summary`, `/api/v1/admin/reports/export.csv` | Reports and CSV export |
| GET | `/api/v1/admin/audit-log`, `/api/v1/admin/job-runs` | Audit trail; proof that jobs run |

### Machine-to-machine and simulator

| Method | Path | Called by | Protection |
| --- | --- | --- | --- |
| POST | `/api/v1/webhooks/payments` | Gateway or simulator | Signature and timestamp check; no user token |
| POST | `/internal/jobs/tick` | Supabase Cron, or the local loop | Internal bearer token from `.env` / Vault |
| GET | `/sim/payments/{id}` | Simulator checkout page | Exists only in SIMULATED mode |
| POST | `/sim/payments/{id}/complete` | Simulator checkout page buttons | Outcome, delay, duplicate webhook, double charge; SIMULATED mode only |
| POST | `/sim/config` | Admin, during demos | Make the next refunds succeed or fail; SIMULATED mode only |

## Project folder structure

One Git repository (a monorepo) in `C:\dev\SreyasEats` with two apps side by side. The frontend is organised by feature; the backend is organised in layers, so each file has one clear job. Folders are created in Phase 2 (frontend) and Phase 7 (backend), not now.

### Repository root

```text
SreyasEats/
  README.md              how to run everything on Windows
  .gitignore             ignores .env files, node_modules, .venv
  docs/
    decisions/           short notes recording each technical decision (ADRs)
  frontend/              React app
  backend/               FastAPI app
```

### Frontend

```text
frontend/
  index.html
  package.json
  vite.config.ts
  tsconfig.json
  .env.example           VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, VITE_API_BASE_URL
  src/
    main.tsx             starts React
    app/
      router.tsx         all routes: /student, /faculty, /vendor, /admin, /sim
      providers.tsx      React Query, auth context
    lib/
      supabase.ts        Supabase client (sign-in only)
      apiClient.ts       fetch wrapper: adds the token, idempotency keys, error format
      money.ts           paise <-> rupees formatting
      time.ts            UTC <-> IST display
    auth/
      AuthProvider.tsx   session + /me
      RequireRole.tsx    route guard per portal
    design-system/
      tokens.css         colours, type, spacing (Phase 2)
      components/        Button, Card, Modal, Toast, Skeleton,
                         PaymentBadge, DemoBadge, SimulatedBanner
    features/
      menu/              MenuPage, FoodCard, CategoryTabs, SearchBar
      cart/              cart store, CartDrawer
      checkout/          CheckoutPage, SlotPicker, PaymentMethodPicker, LocationPicker
      orders/            OrderTracking, OrderHistory, QrToken, DeliveryOtp, StatusTimeline
      payments/          PaymentReturnPage, SimulatedCheckoutPage
      vendorBoard/       BoardPage, OrderCard, PickupScanner, BoardFilters
      vendorDelivery/    DeliveryRunsPage, RunnerPage, OtpEntry
      vendorMenu/        MenuEditor, ItemForm, ImageUpload
      vendorStaff/       StaffList, InviteStaff
      vendorReports/     DailyAnalytics, PaymentSummary, DayClose
      admin/             users, outlets, locations, settings, orders,
                         payments, refunds, reconciliation, reports, audit
      notifications/     NotificationBell, list
    portals/
      student/           layout + routes
      faculty/           layout + routes
      vendor/            layout + routes
      admin/             layout + routes
    types/
      api.ts             TypeScript types generated from FastAPI's OpenAPI schema
```

### Backend

```text
backend/
  requirements.txt       pinned Python packages
  .env.example           DATABASE_URL, SUPABASE_URL, SUPABASE_SECRET_KEY,
                         SUPABASE_JWKS_URL, PAYMENT_WEBHOOK_SECRET,
                         INTERNAL_JOBS_TOKEN, LIVE_PAYMENTS_ALLOWED, JOBS_LOCAL_LOOP
  alembic.ini
  alembic/
    env.py
    versions/            one file per schema change
  app/
    main.py              creates the FastAPI app, routers, CORS, error handlers
    core/
      config.py          settings from .env (Pydantic Settings)
      security.py        JWKS download, cache, token verification
      errors.py          error codes and the JSON error format
      idempotency.py     Idempotency-Key handling
    db/
      session.py         engine (session pooler) and per-request session
      base.py            declarative base, naming conventions
    models/              SQLAlchemy tables: users, outlets, menu, slots, locations,
                         delivery, orders, payments, refunds, webhooks,
                         reconciliation, settings, audit, outbox, notifications, jobs
    schemas/             Pydantic request and response models, same areas
    domain/
      order_states.py    allowed transitions, actors, guards, corrections
      payment_states.py  payment status events
      policies.py        cancellation window, refund policies, capacity rule
    services/            business logic: orders, payments, refunds, slots, menu,
                         users, settings, audit, outbox, notifications,
                         reconciliation, storage (image resize + upload)
    payments/
      gateway.py         the gateway interface
      simulator/         simulator implementation, its /sim routes,
                         signed webhook sender, sim schema models
    api/
      deps.py            current_user, require_role, require_permission
      v1/
        me.py  students.py  catalog.py  orders.py  notifications.py
        vendor/          board.py  pickups.py  delivery.py  menu.py
                         slots.py  staff.py  reports.py  settings.py
        admin/           users.py  outlets.py  locations.py  settings.py
                         orders.py  payments.py  reconciliation.py
                         reports.py  audit.py
        webhooks.py      payment webhooks
        internal.py      /internal/jobs/tick
    jobs/
      tick.py            runs every job in order, records job_runs
      holds.py  payments.py  timeouts.py  no_shows.py
      outbox_worker.py  slots.py  reconcile.py
      local_loop.py      development-only one-minute loop
  scripts/
    seed_demo.py         creates clearly labelled DEMO data
  tests/
    unit/                state machines, policies, money
    integration/         place order, capacity race, webhooks,
                         refunds, permissions, jobs
```

### The backend layers, and why

| Layer | May call | Never does |
| --- | --- | --- |
| `api/` (routes) | `deps`, `services`, `schemas` | Business rules or SQL; it only translates HTTP to a service call |
| `services/` | `domain`, `models`, `payments`, other services | Know about HTTP requests or responses |
| `domain/` | Nothing (pure Python) | Touch the database; this keeps the rules easy to unit-test |
| `models/` | SQLAlchemy only | Contain business logic |
| `payments/` | Gateway or simulator | Change order status directly; it reports events to `services/payments.py` |
| `jobs/` | `services` | Duplicate rules; a job calls the same service function a button would |

The main trade-off: more files than a single `main.py`. In return, a bug in refunds lives in exactly one place, and the state machine can be tested without a running server.

## Decision log and remaining decisions

All six Phase 1 decisions were approved on 15 December 2026. The remaining decisions belong to the phases that use them.

### Decision log (approved)

| # | Decision | Approved choice | Notes |
| --- | --- | --- | --- |
| 1 | Repository location | `C:\dev\SreyasEats` | Outside OneDrive, so `node_modules` and `.venv` are never synced; GitHub is the backup |
| 2 | Supabase projects | Two: `sreyaseats-dev` (development) and `sreyaseats-demo` (college demo, DEMO data only) | Uses both active Free-plan project slots |
| 3 | Testing | Isolated `app_test` schema in the development project only | Safeguards: tests connect as a dedicated database role that owns only `app_test` and has no privileges on `app`, `sim` or `auth`; the test runner refuses to start unless the connection points at the dev project and the schema is `app_test`; every test connection sets `search_path` to `app_test` only; create and drop commands run only against `app_test`; the demo project's connection string never appears in test configuration |
| 4 | SQLAlchemy | Synchronous, psycopg 3 driver | Easier to learn and debug; FastAPI runs it in a thread pool |
| 5 | JWT verification | PyJWT with `PyJWKClient` | Public keys cached; signature, expiry, issuer and audience checked |
| 6 | Signing keys | Asymmetric, preferably ES256 | Switched on in each project's dashboard when it is created |

### Decided later, in the phase that needs it

| Decision | Phase | Note |
| --- | --- | --- |
| Tailwind version and design tokens, fonts, Sreyas-inspired palette | 2 | Design system phase |
| Browser QR scanning approach for the vendor counter | 5 | Test on the canteen's actual phone or tablet |
| Image processing library for menu photos (resize to WebP) | 5, 7 | Pillow is the usual choice in Python |
| Email sender for invitations and verification | 7 | Supabase's built-in email is meant for development and is rate-limited; we check its current limits and, if needed, a free SMTP option |
| Frontend and backend hosting | 10 | Free web services can sleep when idle (Render free spins down after 15 minutes); acceptable for a demo |
| Real payment gateway, merchant account, fees | After approval | Phase 0 assumption 9; the gateway interface is ready for it |
| Student verification method | College | Phase 0 assumption 4; admin approval until then |

Approved Phase 0 items that stay unchanged: Supabase PostgreSQL as the only database, free tools only, DEMO labels, SIMULATED payments, and every setting configurable.

## Practice exercise and interview questions

### Exercise (about 90 minutes, pen and paper)

- [ ] Draw the ER diagram from memory for just orders, order\_items, payment\_attempts, refunds and slots, with every foreign key. Compare with the diagram in this document.
- [ ] Two students press Place order for the last place in a slot at the same moment. Write, step by step, what each database transaction does and which one waits.
- [ ] The simulator delivers a `payment.succeeded` webhook twice, the second one after the hold has expired. List every table row written or changed, in order.
- [ ] Pick three vendor endpoints and write which `deps` checks (role, permission, ownership) and which state-machine guard each one needs.
- [ ] Install nothing yet; just write down your answers to decisions 1 to 6 above.

### Interview questions

Try answering each one aloud before opening it.

- 1\. Why does the browser talk to FastAPI instead of querying Supabase directly?

  One trusted gatekeeper enforces permissions, prices, the state machine and payment rules in one place. Exposing tables to the browser would require writing every rule again as database policies, and one mistake would leak data.
- 2\. How does FastAPI know a Supabase token is genuine without calling Supabase?

  Supabase signs tokens with a private key and publishes the public keys (JWKS). FastAPI verifies the signature, expiry, issuer and audience locally with the cached public key.
- 3\. Why store the user's role in our database instead of trusting a claim in the token?

  A token stays valid until it expires. Reading the role from the database on each request means a deactivation or role change applies immediately.
- 4\. What is the difference between a database constraint and a service-layer rule? Give one of each.

  A constraint is enforced by Postgres for every write (total = subtotal + fee). A service rule needs context or several tables (the slot belongs to the order's outlet). Use constraints wherever possible, because they cannot be bypassed by a buggy endpoint.
- 5\. What does SELECT ... FOR UPDATE do, and where do we use it?

  It locks the selected rows until the transaction ends, so other transactions wanting the same rows wait. We use it on the slot when checking capacity and on the order before any status change.
- 6\. What is the outbox pattern and what problem does it solve here?

  The "refund needed" message is saved in the same transaction as the cancellation, then sent by a worker. If the server crashes after committing, the refund is still remembered; we never refund without a cancellation or cancel without a refund.
- 7\. Why store money as integer paise?

  Floating-point numbers cannot represent most decimal fractions exactly, so sums drift by tiny amounts. Integers are exact.
- 8\. Why copy the item name and price into order\_items?

  Menus change. An order must always show what was bought and at what price, even after the item is renamed, repriced or archived.
- 9\. Why is there a separate sim schema for the simulator?

  A real gateway has its own records. Keeping the simulator's records separate lets reconciliation compare two independent sources, exactly as it will with a real gateway.
- 10\. Why should scheduled jobs be idempotent?

  Jobs can overlap, retry or run late. If running twice has the same effect as running once, none of that can corrupt data.

## Phase 1 completion report

Phase 1 is APPROVED (15 December 2026). No application code, folders, Supabase projects or tables exist yet.

| Deliverable | Status |
| --- | --- |
| System architecture and diagram | Done |
| Frontend, backend, database and auth interactions | Done |
| Authentication, permission layers and permission matrix | Done |
| Database schema: 24 app tables, 2 simulator tables, 15 enums, ER diagram | Done |
| Constraints, indexes and concurrency rules | Done |
| Order and payment state machines, and how they interact | Done |
| Simulated gateway, webhooks, refunds, reconciliation, LIVE lock | Done |
| Background jobs and the 18 configurable settings | Done |
| API endpoints for all four roles, webhooks, jobs and simulator | Done |
| Frontend and backend folder structure, with layering rules | Done |
| Technology choices, trade-offs and free-tier limits | Done (checked 15 December 2026) |
| Open technical decisions | 6 decided (see decision log); the rest are scheduled |

### Phase 0 coverage check

Every approved Phase 0 requirement maps to the design: the four roles and portals (auth section); pickup with QR and code, delivery with OTP and counter fallback (orders table, vendor endpoints); online and offline payments, holds, retries, late and duplicate payments, refunds and reconciliation (payment section); status corrections and audit (state machine, audit\_log); staff permissions (permission matrix); all 18 settings with ranges and approval tracking (settings section); DEMO and SIMULATED labels (is\_demo, payment mode); Supabase PostgreSQL as the only database.

### Development progress summary

| Phase | Status |
| --- | --- |
| 0 Requirements and workflows | Approved (Revision 3) |
| 1 Architecture, database, API, folders | Approved |
| 2 UI/UX design system and frontend setup | Not started |
| 3 to 10 | Not started |

### Next: Phase 2

After approval, Phase 2 sets up the frontend project on your Windows laptop and builds the SreyasEats design system: Sreyas-inspired colours, typography, food cards, the DEMO and SIMULATED badges, and the four portal layouts.
