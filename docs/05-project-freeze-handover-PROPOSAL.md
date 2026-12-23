# SreyasEats — Project freeze and handover (PROPOSAL)

Dec 17, 2026 · B. Rohan\
SreyasEats is paused as of 17 December 2026. The college declined the proposal for now, so the project is preserved as a product design, architecture and frontend portfolio project. It resumes only if another college or an independent canteen shows genuine interest.

**This handover is a PROPOSAL for your review.** Writing it changed nothing in Git, the project folder, the source code or any approved document.

## Final project status

SreyasEats is a designed but unbuilt product. The requirements and architecture are approved, and a frontend design system exists. There is no backend, no database, no authentication, no deployment and no real or simulated payment running anywhere.

| Area | Status on 17 Dec 2026 |
| --- | --- |
| Product requirements | Phase 0 Revision 3 approved 15 Dec 2026 |
| Architecture, database, API design | Phase 1 approved 15 Dec 2026 |
| Faculty-first revision | PROPOSAL (Phase 0 Rev 4, Phase 1 Rev 2), round 3, awaiting final approval; the current working specification |
| Frontend Steps 1 to 5 | Approved; recorded as committed and pushed to `main` (commit IDs unverified until you check git log, V-1) |
| Frontend Step 6 (router, portals, login screens) | Unfinished, unapproved, uncommitted and unpushed; files sit in the local working folder only |
| Frontend Steps 7 and 8, Phases 3 to 10 | Not started |
| Backend (FastAPI) | Not started; no code |
| Database (Supabase) | Not started; no tables or migrations created. Whether any Supabase project exists for SreyasEats requires dashboard verification (V-4) |
| Authentication | Not started; the DEMO role switcher is a frontend preview only |
| Payments | Not started; no gateway, no simulator, no static QR flow built |
| Deployment | None; the app has never been hosted |
| College approval | Declined for now |

## Document register

Four project documents exist as Claude Docs; none of them is changed by this freeze. Export each to PDF or Markdown for the archive (see the folder structure below).

| Document | Revision | Status | Link |
| --- | --- | --- | --- |
| SreyasEats — Phase 0: Product Requirements & Workflows | Revision 3 (15 Dec 2026) | APPROVED; keep unchanged | [Phase 0](https://claude.ai/artifact/XU9oCr66jQfFuMaRXkZ1Cj) |
| SreyasEats — Phase 1: Architecture, Database, API & Folder Structure | Approved version with decision log (15 Dec 2026) | APPROVED; keep unchanged | [Phase 1](https://claude.ai/artifact/UdPfYJodsNBCSLuy5kihw7) |
| SreyasEats — Phase 2 Plan: Design System & Frontend Setup | Plan with progress log; Steps 1 to 5 Complete, Step 6 “code written, awaiting review” | APPROVED plan; progress log not updated for the freeze | [Phase 2 plan](https://claude.ai/artifact/DYXNctZDZ1gu69vpRXBoLR) |
| SreyasEats — Faculty-first revision (Phase 0 Rev 4, Phase 1 Rev 2) | PROPOSAL, round 3 consistency pass (17 Dec 2026) | Awaiting final approval; the current working specification; not merged into Phase 0 or Phase 1 | [Faculty-first proposal](https://claude.ai/artifact/8Ej37L3da1Dercb38CBV7A) |
| SreyasEats — Project freeze and handover | This document | PROPOSAL for your review | This page |

How to read them together: Phase 0 Rev 3 and Phase 1 are the last **approved** baseline. The faculty-first proposal is the **latest thinking** and records every difference from that baseline in its change logs. If the project restarts, the first decision is whether to approve, adjust or drop that proposal (see the restart checklist).

In the repository: the root `README.md` and `frontend/README.md` exist. The root README was edited during Step 6 to add a “Preview the portals” section; that edit is part of the uncommitted Step 6 work.

## Completed frontend steps and commits

Five Phase 2 steps are complete, and four of them produced commits on `main` at `github.com/Ro16haan/SreyasEats`. Step 1 installed tools and produced no commit. The hashes and messages below are UNVERIFIED. They come from the Phase 2 progress log and our sessions, not from Git, and they stay unverified until you personally check them with git log --oneline.

| Step | What it delivered | Completed | Commit (unverified) | Message as recorded |
| --- | --- | --- | --- | --- |
| 1 Tools | Node.js v26, npm 11.21.3, Git 2.55.0, VS Code 1.150.0 with ESLint, Prettier and Tailwind CSS IntelliSense; `C:\dev`; empty private repo | 15 Dec 2026 | None | Not applicable |
| 2 Project setup | Vite 8.4.3, React 19, TypeScript 6 in `frontend/`; Prettier 3.10.3; root `.vscode/settings.json`, `.gitignore`, `.gitattributes` (LF), `README.md` | 16 Dec 2026 | `d0ecbac` | chore: set up Vite React TypeScript frontend with Prettier |
| 3 Tailwind, tokens, fonts | Tailwind CSS 4.3 via the Vite plugin; `tokens.css` with the approved palette; DM Sans 400, 500, 700 self-hosted; `/design` gallery with live contrast checks | 16 Dec 2026 | `6834722` | feat: add Tailwind CSS, design tokens, DM Sans and the design gallery |
| 4 Core components | Button, Input, Select, SearchField, Card, Badge (14 order and 11 payment statuses, DEMO, SIMULATED, veg and non-veg); 44 px targets; 3 px focus ring | 16 Dec 2026 | `4198230` | feat: add core components (Button, form fields, Card, Badge) to the design system |
| 5 Composite components and motion | FoodCard, QuantityStepper, CartPreviewBar, StatusTimeline, Modal and BottomSheet on native dialog, Toasts, Skeleton, EmptyState, DEMO and SIMULATED banners, reduced-motion support | 16 Dec 2026 | `926866a` | feat: add FoodCard, StatusTimeline, dialogs, toasts and motion to the design system |

For each of Steps 2 to 5, the progress log records that the format check, lint and build passed on your laptop and that you approved the step before committing. At Step 5, the automated pre-handover test also recorded 36 colour pairs passing WCAG AA at 360 and 1280 px. The latest commit on `main` is therefore expected to be `926866a`, and it contains no router, portals or login screens.

## Step 6: unfinished work

Step 6 (router, portal layouts, login screens) is **not complete and not approved**. Its files exist only in `C:\dev\SreyasEats`, uncommitted and unpushed, and they were written before the faculty-first proposal, so several screens describe a model that has since changed.

### What exists in the working folder

- About 40 files: 7 existing files modified (`App.tsx`, `DesignGallery.tsx`, `Toast.tsx`, `demo/menu.demo.ts`, `types/menu.ts`, `public/favicon.svg`, root `README.md`) and about 33 new ones (router, DEMO session and `RequireRole`, shared login page, landing, 404, “coming soon” page, four portal layouts and pages, menu browser, cart, orders, vendor order card, simulated checkout page, DEMO orders).
- Two changes to approved Step 5 behaviour: toasts moved to the top on phones, and the customer header, bottom navigation and cart bar use more opaque glass.
- The DEMO role switcher and `RequireRole` are preview tools only, not security, as the code comments state.

### Verification status

| Check | Status |
| --- | --- |
| Format check, lint, build and Playwright run on my sandbox copy at 360, 768 and 1280 px (16 Dec) | Passed on the copy. This is not verification on your laptop |
| You opened the four portals and checked them one by one | Done, as you report |
| Format check, lint and build on your laptop | **Not confirmed** |
| Full responsive check at 360, 768 and 1280 px on your laptop | **Not confirmed** |
| `react-router` installed | Listed in `frontend/package.json` (file changed 16 Dec 2026, 14:51 IST) |
| Vite starter files removed | Absent from the working folder. Whether they were removed with `git rm` (staged) or deleted by hand is **not verified** |
| `frontend/dist` build output | Dated 16 Dec 2026, 14:52 IST. This suggests a build completed once, but is **not** a confirmed pass |
| Your approval | Not given |

### Outdated assumptions in the Step 6 code

| File | Assumes | Current proposal says |
| --- | --- | --- |
| `portals/faculty/FacultyMenuPage.tsx` | Faculty order delivery only; “Confirm with your one-time code”; pickup-only items hidden | Delivery or pickup; no OTP; pickup-only items allowed for pickup |
| `auth/roles.ts` | Faculty blurb mentions a one-time code | No OTP |
| `pages/LandingPage.tsx` | “Faculty get staffroom delivery”; students order now | Faculty choose delivery or pickup; student ordering opens only after approval |
| `portals/vendor/VendorBoardPage.tsx` | Buttons “Assign runner” and “Enter delivery code” | “Send with Aayama”, “Record delivery result”; a separate payment verification queue |
| `demo/orders.demo.ts` | All faculty DEMO orders are deliveries | Needs a DEMO faculty pickup order |
| Student portal | Ordering looks open | A “student ordering opens after college approval” state |
| Payment badges and checkout preview | PAID ONLINE, collect on delivery by a runner, simulated gateway checkout | Pilot pays by the canteen’s static UPI QR with staff verification; new state “Payment verification pending” |

**Also outdated in committed code (Step 4):** `design-system/status.ts` defines 11 payment statuses. The proposal adds VERIFICATION\_PENDING and the UPI\_QR checkout choice. Badge labels such as PAID ONLINE assume a gateway. These are recorded here, not changed.

### Options for preserving Step 6 (each needs your explicit approval)

1. **Leave it as is** in the working folder. No Git change, but the work exists on one laptop only.
2. **Archive a copy** of the complete working folder, including .git and hidden files, but without `node_modules` and dist, into the project archive. No Git change. See "Copying the working folder" below.
3. **Commit it to a separate branch** such as `wip/step-6-unreviewed`, with a message that says unfinished and unapproved, and push that branch. `main` stays at `926866a`. This needs a commit and push, so it happens only if you say so.

You chose option 2 on 17 December 2026. Options 1 and 3 are not being used, and no Git change is made.

## Stack, architecture and design decisions

The summary below is a snapshot for quick reference; the Phase 0, Phase 1 and faculty-first documents remain the source of truth. Items marked *(proposal)* come from the unapproved faculty-first revision.

### Technical stack

| Layer | Choice | State |
| --- | --- | --- |
| Frontend | React 19, Vite 8.4, TypeScript 6, Tailwind CSS 4.3, React Router 8.5, Motion for React 15, Lucide React | Steps 1 to 5 committed; React Router only in uncommitted Step 6 |
| Design system | Navy, royal, gold and cream palette; DM Sans 400, 500, 700; WCAG AA; 44 px targets; reduced motion | Committed |
| Backend | Python, FastAPI, synchronous SQLAlchemy 2.0 with psycopg 3, Pydantic v2, Alembic | Designed only |
| Database | Supabase PostgreSQL, the only database | Designed only |
| Authentication | Supabase Auth; FastAPI verifies tokens with PyJWT `PyJWKClient`; asymmetric ES256 keys | Designed only |
| Jobs | Supabase Cron (pg\_cron) calling one FastAPI tick each minute; a local loop in development | Designed only |
| Payments | Simulated gateway inside FastAPI for dev and demo; static UPI QR with staff verification for a pilot *(proposal)* | Designed only |
| Hosting | To be chosen in Phase 10 | Not decided |

### Architecture decisions (approved)

1. One responsive web app for every role; no native Android or iOS app.
2. The browser talks only to FastAPI, except for signing in with Supabase Auth. FastAPI is the single gatekeeper for data, permissions and business rules.
3. Roles and permissions are read from our own `users` table on every request, not trusted from the token.
4. Application tables live in a private `app` schema with row level security on and no policies, so Supabase’s Data API exposes nothing.
5. Order and payment status are separate state machines; every change goes through one transition function and writes history.
6. Refunds and side effects use an outbox written in the same transaction.
7. Every timing and policy is an admin setting with a demo default, an allowed range and an approval record; orders keep a policy snapshot.
8. Two Supabase projects: dev and demo. A separate `app_test` schema in dev is used for automated tests, with safeguards.
9. Repository at `C:\dev\SreyasEats`, outside OneDrive.

### Database design decisions

- **Approved Phase 1:** 24 tables in `app` and 2 in `sim`; 15 enums; UUID keys; money in whole paise; timestamps in UTC shown in IST; ON DELETE RESTRICT everywhere; append-only history and audit tables; `is_demo` flags on users, outlets, menu items and staffrooms.
- **Faculty-first revision *(proposal)*:** 25 tables (adds `delivery_carriers`, a list of names with no login); `payment_method` gains UPI\_QR; `payment_status` gains VERIFICATION\_PENDING; RUNNER removed; 16 columns added and 4 removed or renamed; settings go from 18 to 23.

### Key product workflows

| Workflow | Approved Phase 0 Rev 3 | Faculty-first proposal |
| --- | --- | --- |
| Who launches first | Students and faculty | Faculty only; student ordering and sign-up switched off by server-enforced settings |
| Faculty fulfilment | Staffroom delivery | Staffroom delivery or canteen pickup |
| Delivery | A runner with a phone confirms with a one-time code | Aayama, with no device, delivers. Authorised staff record dispatch and the result. The faculty member may tap “I received it” |
| Kitchen | Not specified in detail | Authorised staff read orders aloud to the cooks; no kitchen screen or printed tickets |
| Pickup | QR token or 4-digit code at the counter | Same, for faculty too |
| Payment | Online (simulated gateway) preferred, or pay at counter or on delivery | Pilot: the canteen’s static UPI QR. The faculty member taps “I’ve paid”; staff verify the credit in the canteen’s UPI app. Cash only if approved |
| Rules kept | Not applicable | 14 order states; DELIVERED and COLLECTED require PAID or WAIVED; no customer action can set PAID; refunds tracked to completion |

## Open approval questions and hard launch gates

None of the approval questions has been answered. The full lists are in Phase 0 Rev 3 (17 assumptions) and the faculty-first proposal (C-1 to C-24, which restate four of the Phase 0 ones). With a different college or an independent canteen, the same questions apply to the new customer.

### Open questions, grouped

| Group | Questions (proposal IDs) | Who answers |
| --- | --- | --- |
| Permission to run | Approval of a pilot, dates, admin contact (C-1); success criteria and who approves student activation (C-16) | College, or the canteen owner for an independent canteen |
| People and accounts | Which faculty may order and how they are verified (C-2); how students are verified (C-17); which canteen staff use the dashboard (C-9) | College and canteen |
| Places and times | Staffroom list (C-3); whether delivery is allowed, hours and cutoffs (C-4); counter queue for faculty pickup (C-13) | College and canteen |
| Delivery by Aayama | Who Aayama is (C-5); cash collection (C-6); waiting time (C-7); orders per trip (C-8); storing and showing the carrier’s name (C-12) | Canteen, college for names |
| Devices | Which canteen device, connection and sharing (C-10); who can see the canteen’s UPI app (C-19) | Canteen |
| Payments | Showing the canteen’s static UPI QR (C-11); claim follow-up time (C-20); how refunds are returned (C-21); cash at counter or on delivery (C-22); a generated amount-filled QR later (C-23); personal or business UPI account (C-24); a live gateway, merchant account and fees (Phase 0 assumption 9) | Canteen and college |
| Policies | Refund, no-show and cancellation rules (C-14); whether “I received it” settles disputes (C-15) | College and canteen |
| Data and brand | Data kept and privacy notice (C-18); real menu and prices; use of the college name, logo and colours (Phase 0 assumptions 3 and 14) | College |

### Hard launch gates (nothing goes live until all are met)

1. **Written approval** from the customer (college or canteen owner) for a pilot, with named dates and an admin contact.
2. **Specification approved:** the faculty-first proposal approved, adjusted or replaced, then merged into new Phase 0 and Phase 1 revisions.
3. **Built and tested:** backend, database and frontend implemented, with every acceptance test passing in both launch configurations (pilot and all roles).
4. **Server-side gates verified:** student ordering refused by the server while it is off, and no customer action can set PAID.
5. **Real data replaces DEMO data:** menu, prices, staffrooms and accounts come from the customer; no DEMO data in the pilot project.
6. **Payment arrangement approved:** the canteen’s QR permitted (C-11), cash rules decided (C-22) and a verifier with access to the UPI app named (C-19). No real gateway until LIVE is approved.
7. **Pilot project prepared** using the conversion checklist in the proposal: backup verified, credentials rotated, seed scripts and test jobs blocked.
8. **Canteen dry run** of the operating procedure completed with the real staff.
9. **Privacy notice** published for the people whose data is stored.

## While the project is frozen: do not

- **Do not mark Step 6 complete**, commit it to `main`, or describe it as finished or verified.
- **Do not edit the approved documents** (Phase 0 Rev 3, Phase 1), and do not merge the faculty-first proposal into them.
- **Do not change the faculty-first proposal** without recording it as a new, dated round.
- **Do not create or alter Supabase projects, schemas, tables or migrations**, and do not run database commands.
- **Do not deploy** the frontend or any backend, or share a link that suggests the app is live.
- **Do not take real money:** no real UPI QR in any build, no payment gateway account, no merchant sign-up for SreyasEats.
- **Do not use real people’s data** (faculty, students, canteen staff, Aayama) in any file, demo or screenshot.
- **Do not use the Sreyas name, logo or colours as if endorsed.** The college declined; anything shown publicly describes a design project, not a Sreyas product.
- **Do not upgrade dependencies** or run `npm audit fix` on the frozen code, so the archived state stays reproducible.
- **Do not rewrite Git history:** no reset, revert, rebase, force-push or branch deletion.
- **Do not delete** the working folder, `node_modules` excepted, until the archive copy is verified.
- **Do not claim** in a portfolio, resume or interview that SreyasEats is deployed, used, piloted, approved by a college or processing payments.

## Restart checklist

Work through this checklist only after a college or canteen shows genuine interest: a named contact who wants a pilot, not a general compliment. Each stage ends in your explicit approval before the next one starts, as before.

**1. Qualify the interest**

- [ ] Name the customer, the decision-maker and their contact
- [ ] Write down what they want: faculty only, students too, pickup, delivery, payment method
- [ ] Confirm they can answer the hard-gate questions (approval, staff, devices, UPI account)
- [ ] Check whether “Sreyas” naming and colours must change for this customer

**2. Refresh the specification**

- [ ] Reread the faculty-first proposal; approve, adjust or replace it for this customer
- [ ] Re-ask C-1 to C-24 and the open Phase 0 assumptions for the new customer
- [ ] Merge the approved changes into new Phase 0 and Phase 1 revisions (the old approved versions stay archived)
- [ ] Re-check free-tier limits (Supabase, hosting), because pricing pages change

**3. Restore and verify the codebase**

- [ ] Clone the repository and confirm `main` is at `926866a`
- [ ] Restore Step 6 from the archive copy or WIP branch
- [ ] On the laptop: `npm ci`, then format check, lint, build and the responsive check at 360, 768 and 1280 px
- [ ] Update Node.js and packages deliberately, one step at a time, and re-run the checks
- [ ] Fix the outdated Step 6 assumptions listed above, then review and approve Step 6 before committing it
- [ ] Update `status.ts` and the badges for VERIFICATION\_PENDING and UPI\_QR if the proposal is approved

**4. Continue the plan**

- [ ] Phase 2 Step 7 (responsive and accessibility pass) and Step 8 (completion report)
- [ ] Then Phases 3 to 10 as planned; backend in Phase 7, payments in Phase 8, deployment in Phase 10
- [ ] Create Supabase projects only at the backend phase, following the approved two-project and `app_test` decisions

**5. Before any pilot:** meet every hard launch gate above.

## Portfolio and resume description

The honest framing is a product design and architecture project with a working frontend design system, not a launched app. Each wording below stays inside what was actually done. Adjust the AI-assistance line to describe accurately how you worked.

### One line

> SreyasEats: product design, system architecture and a React design system for a campus canteen ordering web app; paused at the design-and-frontend stage after the college declined a pilot.

### Short project description

> SreyasEats is a self-initiated design for a campus food-ordering web app covering faculty, students, canteen staff and an admin. I wrote the product requirements: order and payment state machines, cancellation and refund rules, edge cases, and a faculty-first launch plan for a canteen whose cooks and delivery person use no devices. I also designed the architecture: a FastAPI backend as the single gatekeeper, a Supabase PostgreSQL schema, a REST API and a role-permission model. I built and committed the frontend design system in React, TypeScript and Tailwind CSS: tokens, accessible components and motion, checked against WCAG AA contrast. Router and portal screens were drafted but not finished. The backend, database and payments were designed but not implemented, and the app was never deployed. The college declined the pilot, so the project is paused.

### Resume bullets

- Wrote the requirements for a multi-role campus canteen ordering web app: workflows, 14-state order lifecycle, separate payment lifecycle, refund and cancellation rules, and acceptance criteria.
- Designed the architecture and data model: FastAPI as the only gatekeeper, a 24-table Supabase PostgreSQL schema with constraints and concurrency rules, a JWT verification approach and a REST API. The data model was later revised to 25 tables in an unapproved proposal.
- Designed a manual payment verification flow for a canteen’s static UPI QR, in which a customer’s “I’ve paid” can never mark a payment as paid.
- Built a React 19, TypeScript and Tailwind CSS 4 design system: design tokens, about 20 components, a living component gallery, WCAG AA contrast checks, 44 px touch targets and reduced-motion support.
- Development was AI-assisted: I directed the design decisions, reviewed and ran every step locally, and approved each commit. *(Suggested wording only: it requires your personal confirmation before you use it anywhere.)*

### Words to avoid

| Avoid | Because |
| --- | --- |
| “Launched”, “deployed”, “live”, “in production” | It was never hosted |
| “Used by faculty or students”, “piloted” | No real users |
| “Approved by Sreyas”, “partnered with” | The college declined |
| “Built a full-stack app”, “built the backend” | Only the frontend design system was built |
| “Integrated UPI payments” | Payments were designed, not built |
| “Reduced queue times by X%” | Nothing was measured |

### Showing it

- **Best evidence:** the four documents (exported as PDFs) and the `/design` component gallery running locally or as screenshots.
- **The repository is private** (created as private in Step 1). Making it public is your choice. Before you do, check that it holds no secrets (no `.env` file has been created so far, but verify) and decide whether the Sreyas name should stay.
- **Screenshots** of Step 6 portals may be used only if captioned “unfinished draft”.

## Suggested archive folder structure

Keep the archive **outside** the Git repository, for example in `C:\dev\SreyasEats-archive`, so freezing it needs no commit. This is a proposal; nothing has been created.

```text
SreyasEats-archive/
  00-README.md                    what this archive is, freeze date, where things are
  01-handover/
    project-freeze-handover.pdf   this document, once approved
  02-approved-specs/
    phase-0-requirements-rev3.pdf          APPROVED 15 Dec 2026
    phase-1-architecture.pdf               APPROVED 15 Dec 2026
    phase-2-plan-with-progress-log.pdf
  03-proposals/
    faculty-first-rev4-rev2-PROPOSAL-round3.pdf   not approved
  04-code/
    git-log.txt                   output of git log --oneline --all
    git-status-at-freeze.txt      output of git status, showing Step 6 uncommitted
    copy-log.txt                  robocopy log of the snapshot
    working-folder-snapshot-2026-12-17/
                                  complete copy of C:\dev\SreyasEats: .git,
                                  .gitignore, .gitattributes, .vscode, README.md,
                                  frontend (with its hidden config files);
                                  without node_modules and dist
  05-screenshots/
    design-gallery/               Steps 3 to 5, committed work
    step-6-draft-UNFINISHED/      captioned as unfinished
  06-portfolio/
    project-description.md        the approved wording from this handover
```

Export each Claude Doc to PDF (and Markdown, if you want searchable text) with its date in the file name. The two `git-*.txt` files come from read-only commands (`git log --oneline --all` and `git status`). You run them, because I make no Git or filesystem changes without your approval.

### Copying the working folder (option 2, chosen 17 Dec 2026)

The snapshot preserves the project exactly as it stands: the committed history, the uncommitted Step 6 files and anything staged. It can then be restored on any machine. **You run every command below; I create no folders and copy no files.** The original folder is only read, never changed.

| Included | Excluded, and why |
| --- | --- |
| `.git` (full history, the index, any staged deletions) | `node_modules`: reinstalled later with `npm ci` from `package-lock.json` |
| `.gitignore`, `.gitattributes`, `.vscode/` | `dist`: build output, rebuilt later with `npm run build` |
| Root `README.md`, including the uncommitted Step 6 edit |  |
| `frontend/`: `src`, `public`, `package.json`, `package-lock.json`, `.prettierrc`, `.prettierignore`, `eslint.config.js`, `tsconfig*.json`, `vite.config.ts`, `index.html`, `README.md` |  |

**1. Prepare.** Close VS Code and stop any running `npm run dev`, so no file changes during the copy. Then create the archive folder outside the repository:

```powershell
New-Item -ItemType Directory -Path C:\dev\SreyasEats-archive\04-code
```

**2. Record the Git state, read-only.** `--no-optional-locks` stops `git status` from refreshing the index, so the original folder is left exactly as it is.

```powershell
git -C C:\dev\SreyasEats --no-optional-locks status > C:\dev\SreyasEats-archive\04-code\git-status-at-freeze.txt
git -C C:\dev\SreyasEats --no-optional-locks log --oneline --all > C:\dev\SreyasEats-archive\04-code\git-log.txt
```

**3. Copy.** `robocopy` with `/E` copies every subfolder and hidden file, including `.git`. `/XD` skips any folder named `node_modules` or `dist`. Without `/MIR`, `/MOV` or `/PURGE`, robocopy never deletes or moves anything in the source.

```powershell
robocopy C:\dev\SreyasEats C:\dev\SreyasEats-archive\04-code\working-folder-snapshot-2026-12-17 /E /COPY:DAT /DCOPY:T /XD node_modules dist /R:1 /W:1 /NP /LOG:C:\dev\SreyasEats-archive\04-code\copy-log.txt
```

Robocopy exit codes 0 to 7 mean success; 8 or higher means something failed, and the log says what.

**4. Verify the copy, read-only.**

```powershell
$src = 'C:\dev\SreyasEats'
$dst = 'C:\dev\SreyasEats-archive\04-code\working-folder-snapshot-2026-12-17'
$skip = '\\(node_modules|dist)\\'
(Get-ChildItem $src -Recurse -Force -File | Where-Object { $_.FullName -notmatch $skip }).Count
(Get-ChildItem $dst -Recurse -Force -File).Count
git -C $dst --no-optional-locks status
git -C $dst --no-optional-locks log --oneline -1
```

The two file counts should match. The snapshot’s `git status` should list the same changes as `git-status-at-freeze.txt`, and its latest commit should match the original’s. Do not run `npm install` or a build inside the snapshot.

**5. Leave `C:\dev\SreyasEats` as it is.** The snapshot is a copy, not a move, and nothing in the original is deleted or committed.

## To verify before the freeze is final

These items could not be confirmed from the documents or from listing the project folder. Each one is a read-only check, run by you.

| # | Item | How to check | Why it matters |
| --- | --- | --- | --- |
| V-1 | The four commit hashes and messages, and that `main` on GitHub is at `926866a` | `git log --oneline` and `git status` in `C:\dev\SreyasEats` | The commit table above comes from the progress log, not from Git |
| V-2 | Whether the Vite starter files were removed with `git rm` (staged) or deleted by hand | `git status` lists them as “deleted”, staged or unstaged | Tells you exactly what an eventual Step 6 commit would contain |
| V-3 | Whether format check, lint and build pass on the Step 6 code | `npm run format:check`, `npm run lint`, `npm run build` in `frontend` (the build writes a new dist output inside the working folder, so run these, if at all, only after the snapshot is made) | Step 6 verification is unconfirmed; run these only if you want the result recorded |
| V-4 | Whether any Supabase project exists for SreyasEats (requires dashboard verification; the documents record none) | Supabase dashboard | The documents say none exist; confirm before writing “no database” anywhere public |
| V-5 | No `.env` or secret files exist in the folder or the Git history | Look for `.env*` files; `git log --all -- "*.env*"` | Required before making the repository public |
| V-6 | The repository is still private | GitHub repository settings | Affects how you share it in a portfolio |
| V-7 | The AI-assistance wording in the resume bullets | Your own judgement | It must describe accurately how the work was done |

The Phase 2 progress log is not updated as part of this handover. It stays as it is, with Step 6 marked “code written, awaiting review”, until you give a separate instruction. This handover stays marked PROPOSAL until you explicitly approve it.
