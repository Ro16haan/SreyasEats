# SreyasEats — Faculty-first revision (PROPOSAL)

Dec 16, 2026 · B. Rohan

SreyasEats will be built for every role but launched to faculty only. Students stay fully built and tested, and their ordering is switched off by a server-enforced launch setting until the college approves it. This proposal revises Phase 0 (to Revision 4) and Phase 1 (to Revision 2). The approved documents stay unchanged until you approve this proposal; after that, the changes are merged into them.

## Status and how to read this proposal

**Status: PROPOSAL, round 3 (consistency pass, 17 Dec 2026), awaiting your final approval.** You approved the overall direction and decided X-7, X-8 and X-10 on 16 December 2026; this round folds those decisions in. The approved Phase 0 and Phase 1 documents, the source code and the Phase 2 work are unchanged, and the Step 6 review stays on hold.

Every change is tagged with one of four labels:

| Label | Meaning |
| --- | --- |
| APPROVED | Already approved in Phase 0 Rev 3 or Phase 1; kept as is |
| NEW PRODUCT | A product decision you made in the faculty-first brief |
| SUGGESTED | A technical change I propose to carry out your decision; needs your approval |
| COLLEGE | Cannot be settled by us; needs the college or the canteen to decide |

What stays exactly as approved: the stack (React, Vite, TypeScript, Tailwind CSS v4, React Router, Motion, Lucide; FastAPI, synchronous SQLAlchemy, Pydantic, Alembic; Supabase PostgreSQL and Supabase Auth; PyJWT with `PyJWKClient` and ES256 keys). It also covers FastAPI as the only gatekeeper, the dev and demo Supabase projects, the `app_test` schema, the payment simulator, and the LIVE lock. The order lifecycle, the gateway payment lifecycle (kept for dev, demo and a later LIVE launch), cancellation, refunds, reconciliation, idempotency, concurrency, audit, DEMO labels and one responsive web app with no native apps all stay too.

Names used here: **authorised canteen staff** are the few people with dashboard access (the `COUNTER` permission, shown in the UI as "Authorised staff"). **Aayama** is the canteen's delivery person or people, who use no device. **Cooks and chefs** use no device either.

## Decision log for this revision

All three open contradictions are now decided. Your final approval of the whole proposal is still pending.

| Decision | Decided | Outcome | Where it lands |
| --- | --- | --- | --- |
| Faculty-first direction: build every role, launch faculty only, students off until approval, delivery or pickup, no devices for Aayama, cooks or chefs | 16 Dec 2026 | Approved | Whole proposal |
| X-7 Pilot payments | 16 Dec 2026 | Faculty pay to the canteen's existing static UPI QR shown in SreyasEats. Tapping "I've paid" only asks for a check. Authorised staff verify the credit in the canteen's UPI account before payment becomes PAID. No payment gateway or webhooks in the pilot. SIMULATED gateway stays in dev and demo. Cash is an alternative if approved | Static UPI QR payment section, payment lifecycle, database, API |
| X-8 Pay on delivery | 16 Dec 2026 | Option A: DELIVERED still requires PAID or WAIVED. Faculty may pay by the canteen QR before delivery; cash via Aayama only if approved. Staff record payment after verifying it. Unpaid deliveries stay OUT\_FOR\_DELIVERY on a payment follow-up list. "I received it" is evidence of receipt, never of payment | Delivery workflow, state machine, vendor follow-up list |
| X-10 Supabase projects | 16 Dec 2026 | Keep two projects. When the pilot is approved, convert the demo project into the pilot project with safeguards (backup, DEMO data removed, new credentials, seed scripts and test jobs disabled). Demos move to dev with synthetic data. No paid third project without your approval | Deployment plan |

## Phase 0 Revision 4: change log

Revision 4 changes who the first launch is for, how delivery works on the ground and how the pilot takes payment. It keeps the 14 order states and the refund, reconciliation and idempotency rules, and adds one payment status.

| # | Change | Type | Phase 0 sections affected |
| --- | --- | --- | --- |
| 1 | All five groups are built (faculty, students, canteen staff, super admin, Aayama's delivery work); the first college deployment takes faculty orders only | NEW PRODUCT | Product requirements, MVP feature list |
| 2 | Ordering per role is controlled by launch settings that the server enforces; hiding student pages is not the control | NEW PRODUCT | Requirements, Settings, Admin workflow |
| 3 | Switching student ordering on needs a recorded college approval, in the same way LIVE payments do | SUGGESTED | Settings, Student activation (new) |
| 4 | Faculty choose staffroom delivery or canteen pickup at checkout | NEW PRODUCT | FR-F, Faculty workflow |
| 5 | Faculty pickup uses the existing QR token and 4-digit code | NEW PRODUCT | Faculty pickup workflow (new) |
| 6 | Pickup-only items can be ordered by faculty who choose pickup | SUGGESTED | FR-F-02 |
| 7 | Aayama delivers with no phone, app or account; authorised staff record dispatch, delivery and failed delivery | NEW PRODUCT | Faculty delivery workflow, Vendor workflow |
| 8 | The delivery OTP is removed. DELIVERED is recorded by authorised staff from Aayama's report, or by the faculty member tapping "I received it", always subject to PAID or WAIVED | SUGGESTED | FR-F-07, Order lifecycle actors |
| 9 | Faculty can report a problem with a delivered order; the owner and admin see it | SUGGESTED | FR-F (new FR-F-10) |
| 10 | The RUNNER staff permission is removed; vendor accounts are owner and authorised staff only | NEW PRODUCT | Roles, Staff permissions |
| 11 | Cooks and chefs get instructions by voice only: no kitchen screen, no printed tickets, no accounts | NEW PRODUCT | Canteen operating procedure (new) |
| 12 | A written canteen operating procedure describes the human workflow the software supports | NEW PRODUCT | Canteen operating procedure (new) |
| 13 | Pilot payments use the canteen's existing static UPI QR shown in SreyasEats: faculty claim, authorised staff verify in the canteen's UPI account; no gateway in the pilot (X-7). A verification after the order’s place-by time cancels it with a refund owed; when nobody can check the canteen’s UPI app, QR payments are paused | NEW PRODUCT | Payment lifecycle, Static UPI QR payment (new) |
| 14 | Pay on delivery (X-8, Option A): pay by the canteen QR before or at delivery, or cash to Aayama if approved; staff record payment after verifying it; DELIVERED still needs PAID or WAIVED; unpaid deliveries go on a follow-up list | NEW PRODUCT | Faculty delivery workflow, Payment lifecycle |
| 15 | New payment status VERIFICATION\_PENDING: a QR payment the faculty member has claimed but staff have not yet checked | SUGGESTED | Payment statuses |
| 16 | Refunds of verified UPI payments are owed and returned by the canteen, tracked from REFUND\_PENDING to REFUNDED | SUGGESTED | Refund rules |
| 17 | Cash at the counter and on delivery is controlled by a setting, off in the pilot until approved | NEW PRODUCT | Payment lifecycle, Settings |
| 18 | Dev and demo show a non-payable DEMO QR; the real canteen QR appears only in the pilot | SUGGESTED | Payment lifecycle |
| 19 | The pilot runs in the converted demo project with safeguards; demos move to dev (X-10) | NEW PRODUCT | Deployment plan |
| 20 | Settings go from 18 to 23: seven added, two retired | SUGGESTED | Configurable settings |
| 21 | A student activation procedure and its approval gate are written down | NEW PRODUCT | Student activation (new) |
| 22 | Twenty new approval questions about the pilot, Aayama, canteen staff, devices and UPI payments | COLLEGE | Assumptions requiring college approval |
| 23 | Order states, cancellation windows, refund triggers, reconciliation, idempotency and audit stay as approved | APPROVED | No change |

## Phase 0 Revision 4: revised requirements

These sections replace or extend the matching Phase 0 sections. Anything not mentioned here stays exactly as Revision 3 says.

### Product scope and deployment strategy

SreyasEats is developed in full for faculty, students, canteen staff and the super admin, and it supports Aayama's delivery work without giving Aayama a device. The first college deployment accepts orders from faculty only (NEW PRODUCT).

- **Development scope:** every portal, workflow and test, including student ordering, is built and kept working from the start.
- **Initial deployment:** faculty ordering only, with staffroom delivery or canteen pickup. Students cannot place orders. The server refuses them, whatever the browser shows.
- **Expansion:** after college approval and a successful faculty pilot, the admin switches student ordering on. No rebuild or code change is needed, and no data migration either.
- **Not a permanent limit:** faculty-first is a setting, not a design choice baked into tables, routes or code paths.

### Roles (revised)

| Role | Who | Has an account | Core job |
| --- | --- | --- | --- |
| Faculty | Staff approved by the admin | Yes | Order for staffroom delivery or canteen pickup; pay online or offline |
| Student | Enrolled students | Yes, once student sign-up opens | Order for counter pickup (switched off during the faculty pilot) |
| Vendor: owner | Canteen operator | Yes | Everything authorised staff can do, plus menu, staff, waivers and refund requests |
| Vendor: authorised staff | The few designated canteen staff who use the dashboard | Yes, one each | Watch orders, tell the cooks, update progress, record handovers, dispatch to Aayama, record delivery results, verify UPI payments and record cash |
| Super admin | Person nominated by the college | Yes | Users, outlets, settings (including launch settings), payments, refunds, audit |
| Cooks and chefs | Kitchen team | **No** | Cook what authorised staff tell them |
| Aayama | Canteen delivery person or people | **No** | Carry orders to staffrooms and report back verbally |

People who never use the software get no account and no role (NEW PRODUCT). Aayama appears in the system only as a name on a short delivery list, so the records can say who carried an order. That list is not a login; see the database changes.

### Functional requirement changes

**Faculty (revised)**

- FR-F-02 Browse, search and build a cart. Pickup-only items can be added; they are blocked only if delivery is chosen.
- FR-F-03 At checkout, choose **Staffroom delivery** or **Canteen pickup**. For delivery, choose an approved staffroom (a default can be saved) and a delivery slot. For pickup, choose a pickup slot.
- FR-F-04 Choose how to pay: Pay now by UPI to the canteen QR (shown first in the pilot), or the pay-later option that matches the fulfilment: Pay at counter for pickup, Pay on delivery for staffroom delivery. The integrated online gateway is offered only after LIVE approval.
- FR-F-06 Track order and payment status. For delivery, the faculty member sees *Out for delivery*, and does not see the carrier's name (see open question C-12).
- FR-F-07 (replaces OTP confirmation) A delivery is completed when authorised staff record it from Aayama's report, or when the faculty member taps **I received it**, whichever comes first.
- FR-F-08 If delivery fails, collect the order at the counter with the order's QR or code before the fallback deadline (unchanged).
- FR-F-10 (new) Report a problem with a delivered order (for example "not received" or "wrong item"). It goes to the owner and admin; nothing changes automatically.
- FR-F-11 (new) Faculty pickup works exactly like student pickup: QR token and 4-digit code, PAID or COLLECT AT COUNTER badge.
- FR-F-12 (new) Pay by the canteen's UPI QR shown in SreyasEats, then tap I've paid (optionally typing the UPI reference). The order shows "Payment verification pending" until canteen staff confirm it, then "Payment confirmed by the canteen".

**Students (unchanged, gated):** FR-S-01 to FR-S-12 stay as written. The server accepts them only while student ordering is switched on, and sign-up only while student sign-up is open.

**Vendor (revised)**

- FR-V-02 Live order board with All, Pickup and Delivery filters and the payment filters, as before.
- FR-V-07 (replaces runner assignment) Group READY delivery orders into a delivery trip, pick the Aayama carrying it from the delivery list, and record **Sent with Aayama**. When Aayama reports back, record **Delivered** or **Not delivered** (with a reason) for each order on the trip. Record any cash Aayama brought back.
- FR-V-11 Two vendor permissions: owner and authorised staff. Runner is removed.
- FR-V-13 (new) Keep the delivery list: add, rename or deactivate a carrier (owner).
- FR-V-14 (new) Verify payments queue: for each claimed UPI payment, check the canteen's UPI account, then Verify (amount confirmed, credit time, UPI reference or note, payer name if shown) or Not found yet (note). Pause QR payments when nobody can check the account.
- FR-V-15 (new) Follow-up list: payments still unverified after the follow-up time or past the order’s place-by time, deliveries still unpaid, refunds the canteen still owes, and payments verified without a reference match.

**Super admin (added)**

- FR-A-10 View and change the launch settings: faculty ordering, student ordering and student sign-up. Every change needs a reason and is audit-logged. Student ordering can only be switched on after the college approval is recorded on that setting.

### Faculty ordering: common steps

1. Sign in at the faculty login page. Accounts are created or approved by the admin.
2. Browse the menu, search and add items to the cart.
3. At checkout, choose **Staffroom delivery** or **Canteen pickup**. Delivery is offered only when the admin has switched delivery on.
4. Pick a slot. Only slots with capacity, and past their cutoff for delivery, are shown.
5. Review the server-computed total, the cancellation rule and the payment choice.
6. Pay now by the canteen QR inside the payment hold and tap I've paid, or choose the pay-later option.
7. The order reaches the kitchen board as PLACED; if paid now by QR, only after authorised staff verify the payment.

### Faculty canteen pickup

1. Authorised staff accept the order and tell the cooks what to make.
2. The faculty member sees the QR and 4-digit code once the order is ACCEPTED.
3. Staff mark Preparing and then Ready; the faculty member gets the in-app READY alert.
4. At the counter, staff scan the QR or type the code and follow the badge: PAID (hand over) or COLLECT ₹X AT COUNTER (the faculty member pays by the canteen QR and staff verify it, or pays cash if allowed; then hand over).
5. The order becomes COLLECTED. The approved grace period and NO\_SHOW rules apply.

### Faculty staffroom delivery with Aayama

1. Authorised staff accept the order and tell the cooks.
2. Staff mark Preparing and then Ready.
3. Staff group READY orders for the same slot into one trip, choose the carrier from the delivery list and tap **Sent with Aayama**. The orders become OUT\_FOR\_DELIVERY.
4. Staff tell Aayama verbally which staffroom and which faculty member each order is for, and, only if cash on delivery is allowed, how much cash to collect. The dashboard shows a large, readable trip summary for this, so nothing needs printing.
5. Aayama carries the food. For a pay-on-delivery order, the faculty member pays by the canteen QR in SreyasEats and taps I've paid, or, only if cash on delivery is approved, pays cash to Aayama.
6. The faculty member may tap **I received it**, which completes the order immediately if payment is already PAID or WAIVED. The tap is evidence of receipt only; it never changes the payment.
7. Aayama returns and reports each order. Staff **verify any UPI payment or count Aayama's cash and record it, then record Delivered, or record Not delivered with a reason. If payment is still missing, the order stays OUT\_FOR\_DELIVERY on the payment follow-up list**.
8. A not-delivered order returns to the counter (DELIVERY\_FAILED), the faculty member is told, and the approved counter-fallback rules apply.

### Canteen operating procedure

This is the human workflow the software is designed around. Every timing and count below is a demo value until the canteen confirms it.

1. **Opening:** an authorised staff member signs in on the canteen's phone, tablet or computer, opens the outlet and checks sold-out items. They also confirm that someone on duty can open the canteen’s UPI app; if nobody can, they switch on Pause QR payments.
2. **New orders:** the dashboard shows new orders with a sound and a highlight. The staff member accepts each one (or rejects it with a reason) within the vendor response timeout. Claimed UPI payments appear in a separate Verify payments queue; the staff member checks each one in the canteen's UPI account and taps Verify or Not found yet.
3. **Kitchen:** the staff member reads the order out to the cooks and chefs, then taps **Start preparing**. The cooks never touch the system.
4. **Ready:** when the food is ready, the staff member taps **Mark ready**.
5. **Pickup:** the staff member scans the QR or types the code, follows the payment badge and taps **Hand over**.
6. **Delivery:** the staff member groups orders into a trip, taps **Sent with Aayama**, and tells Aayama each destination and any cash to collect.
7. **Aayama returns:** the staff member records each order as Delivered or Not delivered, and records any cash.
8. **Closing:** the owner closes the outlet and records the day's counted cash and UPI.

Only the signed-in staff member's actions are recorded. The system cannot see what the cooks or Aayama do, so it records what staff report and who reported it.

### Who does what

| Task | Owner | Authorised staff | Cooks and chefs | Aayama |
| --- | --- | --- | --- | --- |
| Use the vendor dashboard | Yes | Yes | No | No |
| Accept or reject orders | Yes | Yes | No | No |
| Tell the kitchen what to cook | Yes | Yes | Receive verbally | No |
| Update Preparing and Ready | Yes | Yes | No | No |
| Counter handover; verify UPI payments in the canteen's UPI account; record cash | Yes | Yes | No | No |
| Send a trip with Aayama | Yes | Yes | No | Receives verbally |
| Carry food and collect cash on delivery | No | No | No | Yes |
| Record Delivered or Not delivered, and delivery cash | Yes | Yes | No | Reports verbally |
| Manage menu, staff accounts and the delivery list | Yes | No | No | No |
| Waive payments, request refunds, owner corrections | Yes | No | No | No |

### Aayama's workflow (no device)

1. An authorised staff member hands over the trip and says, for each order: staffroom, faculty member's name, and cash to collect if any.
2. Aayama delivers to the staffroom and hands the food to the named faculty member.
3. Only if cash on delivery is approved: Aayama collects the stated cash before handing over the food (COLLEGE to confirm). Otherwise Aayama handles no money.
4. If the faculty member cannot be found, Aayama waits a short time (canteen to decide how long) and brings the food back.
5. Aayama reports back verbally: delivered or not, and hands over any cash.
6. Aayama never needs a phone, app, login, QR scan or printed ticket.

### Student activation after college approval

Student ordering is built and tested now and switched on later in five steps:

1. The college approves student ordering in writing. The admin records the approval (who, when, reference) on the student-ordering setting.
2. The college confirms how students are verified (approved assumption 4).
3. The admin opens student sign-up, and approves or imports student accounts.
4. The admin switches student ordering on, with a reason. The server starts accepting student orders on the next request.
5. The admin watches capacity, no-shows and payments for the first days. If problems appear, switching student ordering off blocks new student orders while existing ones complete normally.

### Configurable settings: changes

| Setting key | Change | Demo default | Approval before real deployment |
| --- | --- | --- | --- |
| `launch.faculty_ordering_enabled` | Added | On | College |
| `launch.student_ordering_enabled` | Added | Off; can be switched on only after the approval is recorded | College |
| `launch.student_signup_enabled` | Added | Off | College |
| `delivery.enabled` | Added (Phase 0 already described a delivery on/off switch; it was missing from the 18 keys) | On in dev and demo; Off in the pilot deployment until approved | College and vendor |
| `payment.upi_qr_enabled` | Added | On in dev and demo with the non-payable DEMO QR; in the pilot, on once the admin uploads the canteen's approved QR | Canteen and college |
| `payment.upi_verification_followup_minutes` | Added | 15 (range 5 to 60) | Canteen |
| `payment.cash_allowed` | Added; options NONE, COUNTER\_ONLY, COUNTER\_AND\_DELIVERY | COUNTER\_AND\_DELIVERY in dev and demo; NONE in the pilot until approved | College and canteen |
| `payment.online` | Unchanged key | On, SIMULATED in dev and demo; Off in the pilot (no gateway) | College and vendor (LIVE) |
| `delivery.otp_max_attempts` | Retired: there is no OTP | Not applicable | Not applicable |
| `delivery.runner_wait_minutes` | Retired as a server rule; how long Aayama waits becomes an operating-procedure instruction | Not applicable | Vendor (as procedure) |

The other approved settings keep their meaning. That makes 23 settings: the approved 18, plus seven added, minus two retired.

## Static UPI QR payment for the pilot

In the pilot, faculty pay the canteen directly by scanning its existing static UPI QR, which SreyasEats displays. A payment counts only after authorised staff find the credit in the canteen's UPI account and record it. This is a manual, staff-verified process, not an integrated payment gateway: SreyasEats never receives, holds or moves the money, and no webhook is involved.

### Payment options in the pilot

| Option | Fulfilment | When faculty pay | Who confirms the payment | Pilot status |
| --- | --- | --- | --- | --- |
| Pay now by UPI (canteen QR) | Pickup or delivery | Before the order reaches the kitchen | Authorised staff, from the canteen's UPI account | On once the canteen approves using its QR (C-11) |
| Pay at counter | Pickup | At collection, by the canteen QR or cash | Authorised staff at the counter | UPI always; cash only if `payment.cash_allowed` permits |
| Pay on delivery | Delivery | Before or when the food arrives, by the canteen QR; or cash to Aayama | Authorised staff, after checking the UPI credit or receiving Aayama's cash | Cash only if approved (C-6, C-22) |
| Online gateway | Any | Not applicable | Gateway webhook | Off in the pilot; SIMULATED in dev and demo |

### The workflow

*Diagram: Faculty can only say they paid; only staff can make a payment PAID (static QR payment · initiated by faculty, verified by staff)*

Pay now by canteen QR. Dashed: outside SreyasEats. Highlighted: the only step that makes a payment PAID.\
Faculty (initiates) · SreyasEats records · Staff (verify) · Canteen UPI account\
pays in own UPI app\
looks for it\
if not found\
Places order · sees the exact amount\
AWAITING\_PAYMENT · payment PENDING, hold on\
Scans canteen QR · types amount, pays\
Money arrives · with its UPI reference\
Taps I've paid · may type the UPI ref\
VERIFICATION\_PENDING · hold stops; in staff queue\
Opens the queue · checks the UPI account\
Credit found: verify · amount, time, UPI ref\
PAID; order PLACED · if late: cancel + refund\
Not found yet · adds a note\
Still pending · faculty told; follow-up list

1. Faculty places an order and sees the final amount the server calculated. The order is AWAITING\_PAYMENT with payment PENDING, and the approved payment hold starts.
2. SreyasEats shows the canteen's UPI QR, the payee name, the exact amount in large type and the order number.
3. Faculty scans the QR in GPay, PhonePe or another UPI app, types the amount (the static QR cannot fill it in) and pays. If the app allows a note, they add the order number.
4. Faculty returns and taps **I've paid**. They may type the UPI reference shown by their app; it helps staff match but proves nothing.
5. Payment becomes VERIFICATION\_PENDING (shown to faculty as "Payment verification pending"). The hold stops counting, the slot place stays held, and the order appears in the staff verification queue. It is not on the kitchen board yet.
6. An authorised staff member checks the canteen's UPI account for a credit with the right amount.
7. If found, staff record the credit time, the UPI reference (or a matching note when the app shows none) and the payer name if shown, then tap **Verify**. Payment becomes PAID and, if the order’s place-by time has not passed, the order becomes PLACED and follows the approved flow. If it has passed, the order is cancelled with a refund owed (see below).
8. If not found yet, staff tap **Not found yet** with a note. The order stays pending, the faculty member is told to check their app, and after `payment.upi_verification_followup_minutes` it moves to the follow-up list. The owner may then cancel it as "payment not received". If the money turns up later, it is recorded and returned as a refund owed.

For pay-at-counter and pay-on-delivery orders, the same claim and verify steps apply whenever the faculty member pays by QR; the order is already PLACED and simply waits for PAID before handover or DELIVERED.

### Payment initiated versus payment verified

|  | Initiated by faculty | Verified by canteen staff |
| --- | --- | --- |
| Action | Taps I've paid | Finds the credit in the canteen's UPI app and records it |
| What it proves | Nothing; it is a request to check | That the canteen received the money |
| Payment status | VERIFICATION\_PENDING | PAID |
| Stored in | `orders.payment_claimed_at`, `orders.payment_claim_reference` (optional, typed by faculty) | One `offline_payments` row: method UPI\_DIRECT, amount, `credited_at`, `upi_reference` or a `verification_note`, `payer_name_seen`, `recorded_by` (verifier), `recorded_at` (verification time) |
| Faculty sees | "Payment verification pending" | "Payment confirmed by the canteen" |
| Can be reversed | The canteen follows up; faculty cannot cancel after claiming | Only by an admin status correction or a refund |

### Terms: UPI\_QR is a choice, UPI\_DIRECT is a receipt

`UPI_QR` records how the faculty member chose to pay at checkout. `UPI_DIRECT` records how the money actually reached the canteen, as staff verified it. One order has exactly one of the first and, once paid, exactly one payment record.

| Value | Enum and column | Means | Set by | Frontend label |
| --- | --- | --- | --- | --- |
| `ONLINE` | `payment_method`, `orders.payment_method` | Integrated gateway | Faculty or student, at checkout | “Pay online” (dev and demo only, SIMULATED) |
| `UPI_QR` | `payment_method`, `orders.payment_method` | Pay now by the canteen QR, before the kitchen sees the order | Faculty or student, at checkout | “Pay now by UPI (canteen QR)” |
| `PAY_AT_COUNTER` | `payment_method`, `orders.payment_method` | Pay at collection (pickup) | Faculty or student, at checkout | “Pay at counter” |
| `PAY_ON_DELIVERY` | `payment_method`, `orders.payment_method` | Pay before or at delivery | Faculty, at checkout | “Pay on delivery” |
| `UPI_DIRECT` | `offline_method`, `offline_payments.method` | A UPI credit seen in the canteen's own UPI app | Authorised staff or owner, through `verify-payment` | Staff button “Verify UPI payment”; faculty sees "Paid by UPI, confirmed by the canteen" |
| `CASH` | `offline_method`, `offline_payments.method` | Cash handed over at the counter or to Aayama | Authorised staff or owner, through `handover` or `record-delivered` | Staff field “Cash received”; faculty sees “Paid in cash” |

The valid pairs are enforced by a check constraint on `offline_payments` and by the endpoints:

| Order `payment_method` | Settled by `offline_payments.method` | `channel` |
| --- | --- | --- |
| UPI\_QR | UPI\_DIRECT only | PREPAID |
| PAY\_AT\_COUNTER | UPI\_DIRECT (after a claim) or CASH (if allowed) | COUNTER |
| PAY\_ON\_DELIVERY | UPI\_DIRECT (after a claim) or CASH via Aayama (if allowed) | DELIVERY |
| ONLINE | No `offline_payments` row; a gateway `payment_attempts` row | Not applicable |

API fields follow the same split: `POST /orders` takes `payment_method`; `verify-payment` takes no method field because it always writes UPI\_DIRECT; `handover` and `record-delivered` take an optional `cash_received_paise`, which always writes CASH.

### Matching a credit to a claim

Staff verify only from what the canteen's own UPI app shows. The faculty member’s claim and typed reference are hints that help staff look; they are never proof, and SreyasEats has no screenshot upload.

| Clue | Read from | Recorded in | Required |
| --- | --- | --- | --- |
| Amount | Canteen's UPI app | Staff confirm it equals the order total; stored as `offline_payments.amount_paise` | Yes |
| Time the credit arrived | Canteen's UPI app | `offline_payments.credited_at` | Yes |
| UPI reference of the credit | Canteen's UPI app | `offline_payments.upi_reference` | Yes whenever the app shows one |
| Payer name | Canteen's UPI app | `offline_payments.payer_name_seen` | When the app shows it |
| Note text the payer added | Canteen's UPI app, if any | Copied into `offline_payments.verification_note` | Only if present |
| Reference typed by faculty | Faculty’s UPI app, typed in SreyasEats | `orders.payment_claim_reference` | Optional; a hint |
| Claim time | SreyasEats | `orders.payment_claimed_at` | Automatic |

**Matching rules**

1. **Strong match:** the amount is equal and the reference in the canteen's app equals the one the faculty member typed. Staff verify.
2. **Match without a shared reference** (the faculty member typed none, or the apps show different formats): the amount is equal, the credit arrived between the order’s creation and the claim plus the follow-up time, and the payer name or note fits. Staff may verify, but must write a `verification_note`. The record is flagged “verified without a reference match” for the owner to review at day-close.
3. **Ambiguous:** if two open claims could match one credit, staff verify neither until a typed reference or the payer name separates them.
4. **One credit, one order:** `upi_reference` is unique. A credit with no reference is unique on `(credited_at, amount_paise)` within the outlet, so it cannot settle two orders.

### Verification after the slot can no longer be served

A claimed payment keeps its slot place, but if staff verify it too late the order is **cancelled with a refund owed. It is never placed into a slot that has passed.**

1. Every order stores `place_by_at` when it is created. For delivery it is the slot’s `order_cutoff_at`. For pickup it is the slot start minus the longest preparation time in the order.
2. **Verified before `place_by_at`:** payment PAID; order AWAITING\_PAYMENT to PLACED; the normal flow continues.
3. **Verified at or after `place_by_at`:** in one transaction the payment record is written and the payment becomes PAID. The order moves AWAITING\_PAYMENT to CANCELLED (system, reason `SLOT_PASSED_BEFORE_VERIFICATION`) and its slot place is released. A refund owed is created and the payment becomes REFUND\_PENDING. The staff screen says "Payment recorded. The slot has passed, so the order is cancelled and ₹X is owed back." The faculty member is told and offered **Order again**, which starts a new order with a new payment.
4. **Rescheduling is not part of the pilot.** Moving a verified payment to another slot or order would need explicit faculty consent and a second order linked to one payment. If you want that later, it comes back to you as a separate change.
5. A claim whose `place_by_at` passes before anyone checks it moves to the follow-up list marked “slot passed”, so staff know the late outcome will apply.

### Verification coverage

Claimed payments never expire on their own, so someone must always be able to check them. That someone is always the owner or an authorised staff member with access to the canteen's UPI app. It is never Aayama or the cooks, and never the admin, who can see claims but cannot verify them.

1. **Opening check:** before opening the outlet, the staff member confirms they can open the canteen's UPI app. If nobody can, they switch on **Pause QR payments** before opening.
2. **First choice:** the authorised staff member on duty, on the canteen device.
3. **Fallback:** another authorised staff member, or the owner, signs in to the vendor portal with their own account on their own device and checks the canteen's UPI app there, if C-19 allows that access. Accounts are never shared.
4. **Nobody can check:** the owner or any authorised staff member switches on **Pause QR payments** for the outlet (`outlets.qr_payments_paused`). New orders cannot choose Pay now by QR; pay-later options stay available where allowed. Existing claims stay pending and are never verified on trust. When they are finally checked, the late-verification rule above applies.
5. **Escalation:** claims older than `payment.upi_verification_followup_minutes` alert the owner in the app. At twice that time they also appear on the admin’s follow-up view, so the admin can contact the canteen.
6. **No cancelling for lack of staff:** the owner may cancel as "payment not received" only after at least one Not found yet note from someone who actually checked the canteen's UPI app.
7. **Day-close:** the owner’s day-close shows every open claim and refund owed. They carry over to the next day’s follow-up list and are never cleared automatically.

### Payment status lifecycle

*Diagram: Only staff verification makes a payment PAID; faculty can only claim (payment status lifecycle · pilot without a gateway)*

Payment status in the pilot, without a gateway. Highlighted arrows are staff actions in SreyasEats.\
PENDING · pay now by canteen QR\
UNPAID · counter or delivery\
VERIFICATION\_PENDING · claimed, not yet checked\
PAID · verified by staff\
EXPIRED · no verified payment\
WAIVED or NOT\_DUE · approved rules\
REFUND\_PENDING · canteen owes a refund\
REFUNDED · return recorded\
I've paid (faculty) · I've paid by QR · staff verify the credit · staff record cash · not found yet: stays here, · on the follow-up list · hold ended, · no claim · or owner cancels after · follow-up: not received · rejected, cancelled or · slot passed: refund owed · staff record the return · with its UPI reference

One new payment status, VERIFICATION\_PENDING, is added. Every other status keeps its approved meaning, except that REFUND\_PENDING and REFUNDED now also apply to a verified UPI payment, refunded by the canteen itself.

### Safeguards

- **A tap is never proof.** No endpoint lets a faculty member set PAID; the claim endpoint can only set VERIFICATION\_PENDING.
- **No screenshot uploads.** SreyasEats has no place to upload one, so nobody is tempted to treat it as proof.
- **Full record:** order ID, expected amount, method, credit time, UPI reference where available (or a verification note), payer name if shown, verifying staff member and verification time.
- **No duplicates:** one payment record per order (unique); the same UPI reference cannot verify two orders (unique); the verify call needs an Idempotency-Key and locks the order row, so a second verify returns 409 `ALREADY_PAID`.
- **Exact amount:** staff confirm the amount equals the order total. A different amount is not verified; it goes to follow-up and the owner decides.
- **Pending is visible:** unverified payments sit in the staff queue and then the follow-up list; nothing expires silently once a faculty member has claimed.
- **QR swap protection:** only the admin can upload or change the canteen QR and payee name; every change is audit-logged, and faculty see the payee name before paying.
- **No real QR in dev or demo:** those projects show a clearly labelled, non-payable DEMO QR, so nobody pays real money for a demo order. The SIMULATED gateway stays available there.
- **Refunds owed are tracked:** if a verified order is rejected or cancelled before cooking, a refund row is created as owed (REFUND\_PENDING) and stays on the follow-up list until staff record the return with its UPI reference (REFUNDED).

### What a static QR can and cannot carry

We checked the NPCI specifications rather than assuming. The canteen's printed QR almost certainly holds only its UPI ID and name, so the payer must type the amount, and the payer's UPI app, not SreyasEats, creates the transaction reference.

- **Amount:** NPCI's linking specification says that with a static QR the customer enters the amount after scanning ([NPCI UPI linking specification 1.6](https://studylib.net/doc/27265723/upi.linking.specs-ver-1.6)).
- **Reference:** a static QR has no transaction reference; the scanning app must create one ([NPCI circular 18](https://www.npci.org.in/PDF/npci/upi/circular/2017/Circular18_BankCompliances_to_enbaleUPIMerchantecosystem_0.pdf)). We cannot put our order number into it.
- **A generated QR is a different thing:** a UPI link can carry an amount and a note (`am`, `tn`), so SreyasEats could draw its own QR from the canteen's UPI ID. That is not the canteen's actual QR, it behaves differently across apps and account types, and we have not tested it. It stays out of the pilot (C-23).
- **Before the pilot:** scan the canteen's real QR with GPay, PhonePe and Paytm without paying, and record what each app fills in. The design does not depend on the result.

The design therefore shows the amount in large type, asks for the order number in the UPI note where the app allows, and asks for the UPI reference after paying.

## Acceptance criteria and edge cases

Each criterion below becomes an automated test in Phase 9. Together they prove that the faculty pilot works and that student ordering is blocked by the server.

### Acceptance criteria

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-L-01 | Student ordering is off; a signed-in, ACTIVE student | The student calls `POST /api/v1/orders` directly, bypassing the UI | 403 `ORDERING_CLOSED_FOR_ROLE`; no order, slot hold or payment attempt is created |
| AC-L-02 | Student ordering is off | A student calls the quote endpoint | 403 with the same code; the student portal shows "Student ordering is not open yet" |
| AC-L-03 | Student sign-up is closed | Someone calls the student registration endpoint | 403 `STUDENT_SIGNUP_CLOSED`; no account row is created |
| AC-L-04 | Student ordering is off and no approval is recorded | The admin tries to switch it on | Refused with `APPROVAL_REQUIRED`; the setting is unchanged |
| AC-L-05 | Approval recorded | The admin switches student ordering on with a reason | Saved, audit-logged with old and new value; the next student order succeeds |
| AC-L-06 | A student order is in progress | The admin switches student ordering off | The existing order continues to its normal end; new student orders get 403 |
| AC-L-07 | Any vendor account | It calls any launch-setting endpoint | 403; nothing changes |
| AC-F-01 | Faculty ordering is on | A faculty member places a pickup order | The order is PLACED (or AWAITING\_PAYMENT if paying now by QR, or online in dev and demo) with fulfilment PICKUP and a QR token |
| AC-F-02 | A faculty cart with a pickup-only item | The faculty member chooses delivery | The quote rejects that item and explains why; switching to pickup accepts it |
| AC-F-03 | A READY faculty pickup order already PAID (QR verified by staff, or online in dev and demo) | Staff scan its QR | The badge shows PAID with no payment step; the order becomes COLLECTED |
| AC-D-01 | Three READY delivery orders for one slot | Staff send them with one carrier | One trip is recorded with the carrier and the staff member; all three become OUT\_FOR\_DELIVERY |
| AC-D-02 | An OUT\_FOR\_DELIVERY order already PAID | Staff record Delivered | DELIVERED; history shows the staff member as actor and "reported by carrier" |
| AC-D-03 | An OUT\_FOR\_DELIVERY order with payment UNPAID (pay on delivery) | Staff record Delivered without recording cash | Refused (`PAYMENT_NOT_RECORDED`): payment must be PAID or WAIVED first (approved rule) |
| AC-D-04 | Same order | Staff record Delivered with cash ₹X | One offline\_payments row (CASH, DELIVERY channel, recorded by that staff member); payment PAID; order DELIVERED, in one transaction |
| AC-D-05 | An OUT\_FOR\_DELIVERY order already PAID | The faculty member taps I received it | DELIVERED; history shows the faculty member as actor |
| AC-D-06 | An order already DELIVERED | Staff record Delivered again | 409 `ALREADY_DELIVERED`; nothing changes |
| AC-D-07 | An OUT\_FOR\_DELIVERY order | Staff record Not delivered with a reason | DELIVERY\_FAILED; collection deadline set from the snapshot; faculty notified |
| AC-P-01 | Authorised staff account | It opens admin pages or calls admin endpoints | 403 |
| AC-P-02 | A faculty member | They request another faculty member's order | 404 |
| AC-P-03 | Any request | It tries to sign in as a cook or as Aayama | Impossible: no such accounts exist, and the delivery list has no link to Supabase Auth |

### New edge cases

| Situation | What SreyasEats does |
| --- | --- |
| Aayama forgets to report one order on a trip | The trip shows it as still out; after a time (setting to be agreed) the owner is alerted to follow up |
| Aayama reports "delivered" but the faculty member says it never arrived | The faculty member reports a problem; the owner investigates; the admin can correct the status or approve a discretionary refund (approved rules) |
| Food delivered but cash not collected | The order cannot become DELIVERED while payment is UNPAID. It stays OUT\_FOR\_DELIVERY on a "payment to follow up" list until cash or UPI is recorded or the owner waives it with a reason (see contradiction X-8) |
| Faculty pays a pay-on-delivery order by the canteen QR before Aayama arrives | The faculty member taps I've paid; staff verify it in the canteen's UPI account; Aayama then collects nothing |
| Staff record Delivered on the wrong order | Admin-only status correction with a reason (approved "any other change" rule); the owner can request it |
| Faculty taps I received it while payment is still UNPAID | Refused with a message that payment must be recorded first; the staff side sees the faculty confirmation |
| Wrong carrier picked for a trip | Owner edits the trip's carrier with a reason; audit-logged |
| The only authorised staff member is absent | The owner or the admin issues another staff account; accounts are never shared |
| A shared canteen device is left signed in | Sessions on the vendor portal end after inactivity (time to be agreed); every action still shows who was signed in |
| A student finds the faculty login page | Sign-in succeeds only for FACULTY accounts; a student account is told it is not a faculty account (approved rule) |
| A student account somehow has a valid token while student ordering is off | Every ordering endpoint checks the flag in the service layer and returns 403 |
| Delivery is switched off while delivery orders are open | Open orders complete normally; checkout offers pickup only |
| Online payments are off during the live pilot | Checkout offers the canteen QR and any cash option the setting allows; no gateway button is shown, and the server refuses ONLINE orders |

### Static QR payment: acceptance criteria

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-Q-01 | A faculty order paid now by QR, payment PENDING | The faculty member taps I've paid | Payment becomes VERIFICATION\_PENDING, never PAID; the order is not on the kitchen board; it appears in the staff queue |
| AC-Q-02 | Any faculty or student account | It calls `verify-payment`, `handover`, `record-delivered` or `record-return`, or sends PAID in any request | 403, or the field is ignored; payment unchanged |
| AC-Q-03 | A claimed UPI\_QR payment, before `place_by_at` | Staff verify with credit time, UPI reference R and the amount equal to the total | One `offline_payments` row (UPI\_DIRECT, PREPAID, R, credit time, staff member, time); payment PAID; order PLACED, in one transaction |
| AC-Q-04 | The same order | Staff verify again, or two staff verify at the same moment | Exactly one succeeds; the other gets 409 `ALREADY_PAID`; still one payment record |
| AC-Q-05 | Reference R already settled another order | Staff try to verify a second order with R | Refused with `UPI_REFERENCE_ALREADY_USED` |
| AC-Q-06 | A claimed payment | Staff enter an amount different from the total | Refused with `AMOUNT_MISMATCH`; the order stays pending and goes to follow-up |
| AC-Q-07 | A claimed payment and the hold time has passed | The expiry job runs | Nothing changes: claimed payments never expire on their own |
| AC-Q-08 | A claim older than the follow-up setting | Staff open the follow-up list | The order is listed with its claim time, the faculty member's reference and every Not found yet note; the owner is alerted |
| AC-Q-09 | A PAID order paid by QR | The vendor rejects it, or the faculty member cancels inside the window | Payment REFUND\_PENDING and a refund owed is listed; staff record the return with its UPI reference; payment REFUNDED |
| AC-Q-10 | The dev or demo project | Anyone opens the payment screen | A non-payable DEMO QR, clearly labelled, is shown; the real canteen QR is never present |
| AC-Q-11 | Owner or authorised staff | They try to change the canteen QR or payee name | 403; only the admin can, and the change is audit-logged |
| AC-Q-12 | A delivery order, payment UNPAID or VERIFICATION\_PENDING | The faculty member taps I received it, or staff record Delivered without payment | Order stays OUT\_FOR\_DELIVERY; 409 `PAYMENT_NOT_RECORDED`; it appears on the payment follow-up list |
| AC-Q-13 | A claimed UPI\_QR payment, now at or after `place_by_at` | Staff verify it | One payment record; payment PAID then REFUND\_PENDING; order CANCELLED with reason `SLOT_PASSED_BEFORE_VERIFICATION`; slot place released; refund owed listed; order never reaches PLACED |
| AC-Q-14 | A claimed UPI\_QR payment one minute before `place_by_at` | Staff verify it | Order PLACED in its original slot |
| AC-Q-15 | A credit with no UPI reference | Staff verify with a note, and later try to use the same credit time and amount for another order | First succeeds and is flagged “verified without a reference match” for owner review; second is refused |
| AC-Q-16 | A UPI\_QR order | Staff try to settle it with cash | Refused with `METHOD_NOT_ALLOWED_FOR_ORDER` (UPI\_QR settles only by UPI\_DIRECT) |
| AC-Q-17 | QR payments paused for the outlet | A faculty member places an order choosing UPI\_QR | 422 `PAYMENT_METHOD_OFF`; existing claims stay in the queue unchanged |
| AC-Q-18 | A claim with no Not found yet note | The owner tries to cancel it as “payment not received” | Refused with `NOT_CHECKED_YET` |

### Static QR payment: edge cases

| Situation | What SreyasEats does |
| --- | --- |
| Faculty pays but forgets to tap I've paid, and the hold ends | The order becomes PAYMENT\_EXPIRED (approved). The money shows up only in the canteen's account; at day-close the owner sees an unmatched credit, contacts the faculty member and returns it or lets them reorder. This is recorded as an owner note |
| Faculty taps I've paid without paying | Staff cannot find the credit; Not found yet; follow-up; the owner cancels as "payment not received" |
| Faculty pays the wrong amount | Not verified; follow-up. The owner either asks for the difference or returns the money and cancels |
| Two faculty members pay the same amount at the same minute | Matching rule 3 applies: staff verify neither until the reference the faculty member typed, the payer name or the UPI note separates them |
| Faculty shares a screenshot with staff | Not accepted as proof; staff still check the canteen's UPI account |
| The canteen's UPI account cannot be opened (phone away, no network) | The verification coverage fallback applies: another authorised staff member or the owner checks from their own device; if nobody can, QR payments are paused and claims wait; nothing is verified on trust |
| Payment found after the owner cancelled for non-payment | Staff record the payment, which immediately creates a refund owed; the canteen returns it |
| Canteen changes its UPI QR | Only the admin uploads the new one; open claims are still checked against the account they were paid to |
| The slot passes while a claim is still unverified | The claim is marked “slot passed” on the follow-up list. Verifying it records the payment, cancels the order (SLOT\_PASSED\_BEFORE\_VERIFICATION) and creates a refund owed; it is never placed into the passed slot |

## Phase 1 Revision 2: change log

Revision 2 adds one table, `delivery_carriers`, for Aayama’s trips, taking the `app` schema from 24 to 25 tables. Static UPI QR payment adds no table, only columns and enum values. Settings go from 18 to 23: seven added and two retired. The architecture, stack and every entry in the approved decision log stay as they are.

| Item | Approved Phase 1 | Revision 2 | Difference |
| --- | --- | --- | --- |
| Tables in `app` | 24 | 25 | Added `delivery_carriers` (delivery, not payment) |
| Tables in `sim` | 2 | 2 | None |
| Enum types | 15 | 15 | Values change in three: `staff_permission` loses RUNNER; `payment_method` gains UPI\_QR; `payment_status` gains VERIFICATION\_PENDING |
| Order states | 14 (7 final) | 14 (7 final) | None |
| Payment statuses | 11 | 12 | Added VERIFICATION\_PENDING |
| Payment methods | 3 | 4 | Added UPI\_QR |
| Staff permissions | 3 | 2 | Removed RUNNER |
| Settings | 18 | 23 | Added `launch.faculty_ordering_enabled`, `launch.student_ordering_enabled`, `launch.student_signup_enabled`, `delivery.enabled`, `payment.upi_qr_enabled`, `payment.upi_verification_followup_minutes`, `payment.cash_allowed`; retired `delivery.otp_max_attempts`, `delivery.runner_wait_minutes` |
| Columns added | Not applicable | 16 | `orders`: `recipient_confirmed_at`, `recipient_issue_at`, `recipient_issue_note`, `payment_claimed_at`, `payment_claim_reference`, `place_by_at`. `offline_payments`: `upi_reference`, `credited_at`, `payer_name_seen`, `verification_note`. `refunds`: `return_reference`. `outlets`: `upi_qr_image_path`, `upi_payee_name`, `qr_payments_paused`. `delivery_runs`: `carrier_id`, `returned_at` |
| Columns removed or renamed | Not applicable | 4 | Removed `orders.delivery_otp`, `orders.otp_failed_attempts`, `delivery_runs.runner_id`; renamed `delivery_runs.departed_at` to `dispatched_at` |

| # | Change | Type | Phase 1 sections affected |
| --- | --- | --- | --- |
| 1 | Launch settings checked by one service-layer function (`ensure_ordering_open`) on every ordering path | NEW PRODUCT | Auth and permissions, Settings, API |
| 2 | Student-ordering setting gets an approval lock like LIVE payments | SUGGESTED | Settings, LIVE lock |
| 3 | Allowed fulfilment per role moves to `domain/policies.py`: students PICKUP; faculty PICKUP or DELIVERY | SUGGESTED | State machines, Service-layer rules |
| 4 | `staff_permission` loses RUNNER (OWNER, COUNTER remain) | SUGGESTED | Enums, Permission matrix |
| 5 | New table `delivery_carriers`: a list of names, no login (the only new table) | SUGGESTED | Table definitions, ER diagram |
| 6 | `delivery_runs.runner_id` becomes `carrier_id`; `departed_at` renamed `dispatched_at`; `returned_at` added | SUGGESTED | Table definitions |
| 7 | `orders` loses `delivery_otp` and `otp_failed_attempts`; gains `recipient_confirmed_at`, `recipient_issue_at`, `recipient_issue_note`, `payment_claimed_at`, `payment_claim_reference` and `place_by_at` | SUGGESTED | Table definitions, Indexes |
| 8 | `payment_method` gains UPI\_QR (a checkout choice); `payment_status` gains VERIFICATION\_PENDING | SUGGESTED | Enums, Payment state machine |
| 9 | `offline_payments` records staff-verified UPI\_DIRECT as well as CASH: adds `upi_reference`, `credited_at`, `payer_name_seen`, `verification_note`; channel PREPAID; method and channel pairs enforced | SUGGESTED | Table definitions |
| 10 | `refunds` adds `return_reference`; an OFFLINE\_RETURN can be owed (PENDING) before the canteen returns it | SUGGESTED | Table definitions, Refund flow |
| 11 | `outlets` adds `upi_qr_image_path` and `upi_payee_name` (admin only) and `qr_payments_paused` (owner or authorised staff); QR image in a private Storage bucket | SUGGESTED | Table definitions, Storage |
| 12 | AWAITING\_PAYMENT to PLACED also by staff verification before `place_by_at`; AWAITING\_PAYMENT to CANCELLED also by the system when verification comes after `place_by_at` (refund owed) and by the owner for "payment not received"; the hold-expiry job skips claimed payments | SUGGESTED | State machine, Jobs |
| 13 | OUT\_FOR\_DELIVERY to DELIVERED: authorised staff or owner (from Aayama's report) or the faculty member (own order); guard PAID or WAIVED unchanged | NEW PRODUCT | State machine |
| 14 | READY to OUT\_FOR\_DELIVERY and OUT\_FOR\_DELIVERY to DELIVERY\_FAILED: owner or authorised staff | NEW PRODUCT | State machine, Permission matrix |
| 15 | Endpoints: 11 changed (one renamed), 12 added, 2 removed | SUGGESTED | API design |
| 16 | Settings: 18 to 23 (7 added, 2 retired) | SUGGESTED | Settings |
| 17 | New audit actions for launch settings, trips, delivery results, payment claims and verifications, QR pauses and changes, and refund returns | SUGGESTED | Audit log |
| 18 | Tests run in two launch configurations; QR payment tests AC-Q-01 to AC-Q-18 | SUGGESTED | Testing |
| 19 | Vendor sessions end after inactivity, because the canteen may share a device | SUGGESTED | Auth |
| 20 | Pilot hosted in the converted demo project with a written conversion checklist; demos move to dev | NEW PRODUCT | Free-tier limits, Deployment |
| 21 | Stack, `app` and `sim` schemas, `app_test`, JWKS, synchronous SQLAlchemy, gateway interface, outbox, jobs, reconciliation design, LIVE lock, 14 order states | APPROVED | No change |

## Architecture diagram

The approved architecture is unchanged in shape: the browser talks to FastAPI, FastAPI alone talks to the database, and sign-in goes straight to Supabase Auth. What changes is a launch gate inside FastAPI, a delivery-trip service, and two new kinds of data in PostgreSQL.

*Diagram: FastAPI stays the only gatekeeper; cooks and Aayama never touch the system (system architecture · faculty-first revision)*

One responsive web app; every device calls FastAPI over HTTPS with its Supabase token. New parts are marked (new).\
Faculty phone or PC · delivery or pickup (new)\
Student phone · ordering off in the pilot\
Admin computer · launch settings (new)\
Canteen device · staff; verifies UPI\
instructions by voice only\
Cooks and chefs · no device, no account\
Aayama · no device, no account\
FastAPI (only gatekeeper)\
Token and role check · JWKS, role, permission\
Launch gate (new) · ensure\_ordering\_open\
Services · orders, refunds, UPI checks, · delivery trips (new)\
Payment simulator · dev and demo only\
Jobs tick · holds, timeouts, outbox\
Supabase\
Auth · sign-in, public keys\
PostgreSQL · app schema: · settings + launch flags · delivery\_carriers (new) · sim schema (simulator)\
Storage · menu photos\
Cron · one tick per minute

The canteen device is the only system screen in the kitchen. Cooks, chefs and Aayama sit outside the system and are reached by voice. The canteen's UPI account is outside it too: faculty pay into it from their own UPI app, and staff check it by eye before verifying, so SreyasEats never connects to it. The payment simulator remains for dev and demo only. The arrows from the left are every role's HTTPS calls; the right-hand arrows are FastAPI's database and key lookups, and the Cron tick that runs the jobs.

## Database changes

The schema grows from 24 to 25 tables in the `app` schema; the `sim` schema is unchanged. No table is created for cooks, chefs, launch flags or payment claims; static QR payment fits into existing tables with a few columns and two enum values. No backend code or migration exists yet (the backend starts in Phase 7), so these changes cost nothing to make now.

| # | Change | Why it is necessary | Rejected alternative |
| --- | --- | --- | --- |
| D1 | **New table `delivery_carriers`**: `id`, `outlet_id` → outlets, `display_name` (not null, unique per outlet among active rows), `is_active`, `is_demo`, `created_at`, `updated_at` | Trips must record who carried the food, for disputes and reports, without giving Aayama an account. A short list avoids typing names (and typos) on every trip | A free-text name on each trip: inconsistent names, so reports cannot group by carrier. A `users` row: would create an account for someone who never signs in, which the brief rules out |
| D2 | **`delivery_runs`**: `runner_id` → users becomes `carrier_id` → delivery\_carriers (not null); `created_by` stays (the staff member who sent the trip); `departed_at` is renamed `dispatched_at`; add `returned_at` (when staff record Aayama's report) | Carrier and staff member are now two different people: one carries, the other records | Keeping `runner_id`: it would have to point at a login account |
| D3 | **`orders`**: drop `delivery_otp` and `otp_failed_attempts` | Nobody at the staffroom can type an OTP into the system | Keeping an unused OTP: dead data and a confusing screen |
| D4 | **`orders`**: add `recipient_confirmed_at` (timestamptz, optional) | Records the faculty member's "I received it", the strongest proof of delivery available without a device for Aayama | A separate confirmations table: one fact per order fits a column |
| D5 | **`orders`**: add `recipient_issue_at`, `recipient_issue_note` (optional; note required when the time is set, by check constraint) | Stores the faculty problem report so the owner and admin can act on it | Using notifications only: a notification is not a durable record |
| D6 | **Enum `staff_permission`**: remove RUNNER | No vendor account will ever hold it; an unused value invites mistakes in permission checks | Keeping it "for later": adding a value later is one migration (already the approved enum policy) |
| D7 | **`settings` rows**: add `launch.faculty_ordering_enabled`, `launch.student_ordering_enabled`, `launch.student_signup_enabled`, `delivery.enabled`; retire `delivery.otp_max_attempts` and `delivery.runner_wait_minutes` | Launch control must be server-side, audited, approvable and changeable without a deployment; the existing settings table already does all four | A new `feature_flags` table: duplicates the settings table, its validation, its audit and its approval columns |
| D8 | **`offline_payments`**: no column change; for delivery orders, `recorded_by` is now an owner or authorised staff member and `channel` stays DELIVERY | The rule "recorded by vendor staff of the order's outlet" already fits | None needed |
| D9 | **`orders` check constraints**: unchanged. The pairing of payment method and fulfilment already allows faculty pickup (PICKUP with ONLINE or PAY\_AT\_COUNTER). Which role may use which fulfilment is a service rule in `domain/policies.py` | Role is on `users`, not `orders`, so a check constraint cannot see it | A trigger reading `users`: harder to test and to change at student launch |
| D10 | **Indexes**: drop nothing; add `delivery_runs (outlet_id, returned_at)` for "trips still out" and `orders (outlet_id) where recipient_issue_at is not null` for the owner's problem list | The two new dashboard lists | None |

**Static UPI QR payment changes**

| # | Change | Why it is necessary | Rejected alternative |
| --- | --- | --- | --- |
| D11 | **Enum `payment_method`**: add UPI\_QR. Check constraint becomes PICKUP with ONLINE, UPI\_QR or PAY\_AT\_COUNTER; DELIVERY with ONLINE, UPI\_QR or PAY\_ON\_DELIVERY. `hold_expires_at` required for ONLINE and UPI\_QR | Paying now by QR holds the order until staff verify it, like ONLINE, but has no gateway attempt and no webhook | Reusing ONLINE: it would run through gateway code, where a webhook may set PAID automatically |
| D12 | **Enum `payment_status`**: add VERIFICATION\_PENDING | Separates "faculty says paid" from PENDING (nothing claimed) and PAID (verified), in every query, badge and report | A boolean on orders: a claimed payment would still read as PENDING everywhere |
| D13 | **`orders`**: add `payment_claimed_at` (timestamptz) and `payment_claim_reference` (text, up to 35 characters, optional, typed by faculty) | Stores the faculty member's initiation apart from the staff verification. Repeat taps before verification only update the reference; the audit log keeps each one | A claims table: an order has one claim |
| D14 | **`offline_payments`**: add `upi_reference` (unique when present), `credited_at` (timestamptz), `payer_name_seen` (text, optional) and `verification_note` (text). `channel` gains PREPAID beside COUNTER and DELIVERY. Check constraints: UPI\_DIRECT needs `credited_at` and either `upi_reference` or `verification_note`; PREPAID needs UPI\_DIRECT; CASH needs COUNTER or DELIVERY. Unique `(order's outlet, credited_at, amount_paise)` when `upi_reference` is empty. `recorded_by` and `recorded_at` are the verifier and verification time | Every staff-confirmed payment, cash or UPI, before the order or at handover, lives in the one table that already allows one record per order, with every matching clue staff saw | A new verifications table: it would duplicate this one |
| D15 | **`refunds`**: add `return_reference` (unique when present). An OFFLINE\_RETURN can now be PENDING (owed) and then SUCCEEDED (returned) | A verified UPI payment cannot be refunded through a gateway: the canteen returns it and staff record the return | Reusing `provider_refund_id`: that column means a gateway's refund ID |
| D16 | **`outlets`**: add `upi_qr_image_path` (private Storage bucket) and `upi_payee_name`, set only by the admin; add `qr_payments_paused` (boolean, default false), set by the owner or authorised staff | The QR belongs to the outlet's UPI account. The pause switch is the coverage fallback when nobody can check that account, and it sits beside the approved `orders_paused` | A setting: the pause is an operational switch like `orders_paused`, not a policy with a range and an approval |
| D17 | **`orders`**: add `place_by_at` (timestamptz, not null), set at creation: delivery = the slot’s `order_cutoff_at`; pickup = slot start minus the longest preparation time in the order | Gives verification one exact, stored deadline; a later check never places an order into a slot that has passed | Recomputing it at verify time: prep times and settings may have changed since the order was made |
| D18 | **Index** `orders (outlet_id, payment_status) where payment_status = VERIFICATION_PENDING` | The staff verification queue and follow-up list | None |

The hold-expiry job (`expire_payment_holds`) skips orders whose payment is VERIFICATION\_PENDING, and the slot-capacity count includes them, so a claimed order keeps its place until it is verified or cancelled.

**Unchanged on purpose:** the other 12 enums; the 14 order states; `order_status_history`, `audit_log` and their append-only triggers; `payment_attempts`, `webhook_events`, reconciliation tables, `outbox_events`, `job_runs`, and the `sim` schema. The gateway design stays in place for dev, demo and a later LIVE launch.

**Relationships added or changed**

| Child column | References | Cardinality | Required |
| --- | --- | --- | --- |
| `delivery_carriers.outlet_id` | outlets | Many to one | Yes |
| `delivery_runs.carrier_id` | delivery\_carriers | Many to one | Yes |
| `delivery_runs.created_by` | users | Many to one | Yes (unchanged) |
| `delivery_runs.runner_id` | users | Removed | Not applicable |

All foreign keys keep ON DELETE RESTRICT: a carrier who stops working for the canteen is deactivated, never deleted, so old trips keep their name.

*Diagram: One new table and six changed tables carry the revision (ER diagram · tables touched by this revision)*

Highlighted = new table. Also changed but not drawn: refunds gains return\_reference.\
1 : n · 1 : n · 1 : 1 · n:1 · optional outlet\_id · 1 : n · 1 : 1\
users · id, role, status · no rows for cooks or Aayama\
outlets · id, name, is\_open · UPI QR image, payee (new) · qr\_payments\_paused (new)\
delivery\_carriers (new) · id, outlet\_id · display\_name, is\_active · no login, no auth link\
vendor\_staff (changed) · user\_id, outlet\_id · permission: OWNER, COUNTER\
settings (7 new rows) · launch.\* ordering flags · delivery.enabled · payment.\* QR and cash\
delivery\_runs (changed) · carrier\_id (was runner\_id) · created\_by → users · dispatched\_at, returned\_at\
orders (changed) · fulfilment\_type, delivery\_run\_id · recipient\_confirmed\_at (new) · recipient\_issue\_at, \_note (new) · payment\_claim\_\*, place\_by\_at · (both new) · delivery\_otp removed\
offline\_payments (changed) · order\_id, method, channel · recorded\_by: verifying staff · upi\_reference, credited\_at, · payer\_name\_seen, note (new)

The carrier list hangs off the outlet, not off users, so no carrier can ever sign in. Orders reach their carrier only through the trip that carried them.

## Order and fulfilment lifecycles

The order still has 14 states and 7 final states, and payment status still lives separately with its approved rules. Three delivery transitions and two payment-wait transitions change who may trigger them, and the creation step gains the launch check.

*Diagram: Delivery and payment-check steps change hands; the 14 states stay (order lifecycle · changed transitions highlighted)*

Highlighted arrows: transitions whose actor changes in this revision. Grey arrows are unchanged.\
AWAITING\_PAYMENT\
PLACED\
ACCEPTED\
PREPARING\
READY\
COLLECTED\
OUT\_FOR\_DELIVERY\
DELIVERED\
DELIVERY\_FAILED\
NO\_SHOW\
Ends without food · REJECTED, EXPIRED, · CANCELLED, PAYMENT\_EXPIRED · approved rules, unchanged\
pickup: QR or code · (faculty or student) · Sent with Aayama: owner · or authorised staff · staff record Aayama's report, · or faculty taps I received it; · payment PAID or WAIVED · Not delivered: owner or · authorised staff, reason · counter fallback · before deadline · verified payment: gateway or staff check · deadline passed

All grey paths, cancellations, payment holds, corrections and refund triggers are exactly as approved. Pickup NO\_SHOW after the grace period is unchanged and left out of the picture.

### Transition changes

| Transition | Approved actor and condition | Revised actor and condition |
| --- | --- | --- |
| (new) to AWAITING\_PAYMENT or PLACED | Student (pickup) or faculty (delivery) | Student only while student ordering is on (pickup); faculty while faculty ordering is on (pickup or delivery). Pay now by QR (UPI\_QR) starts at AWAITING\_PAYMENT, like ONLINE; `place_by_at` is stored |
| AWAITING\_PAYMENT to PLACED | System, after a verified webhook or gateway check | Also owner or authorised staff, by verifying a QR payment before `place_by_at`; never by the faculty member's claim |
| AWAITING\_PAYMENT to PAYMENT\_EXPIRED | System, when the hold ends without payment | System, only if payment is still PENDING (no claim made) |
| AWAITING\_PAYMENT to CANCELLED | Customer (own order) or admin | Customer only before claiming payment. Also the system, when a QR payment is verified at or after `place_by_at` (reason SLOT\_PASSED\_BEFORE\_VERIFICATION; refund owed). Also the owner, with reason "payment not received", after the follow-up time and at least one Not found yet note |
| READY to OUT\_FOR\_DELIVERY | Owner or counter staff; runner assigned | Owner or authorised staff; trip recorded with a carrier from the list |
| OUT\_FOR\_DELIVERY to DELIVERED | Assigned runner or owner; correct OTP; payment PAID or WAIVED | Owner or authorised staff (recording Aayama's report), or the faculty member (own order); payment PAID or WAIVED |
| OUT\_FOR\_DELIVERY to DELIVERY\_FAILED | Assigned runner or owner; after the runner wait; reason | Owner or authorised staff; reason required |
| Correction DELIVERY\_FAILED to OUT\_FOR\_DELIVERY | Owner; runner tries again | Owner; Aayama tries again (unchanged rule) |

### How a delivery actually happens

*Diagram: Aayama and the cooks only hear instructions; staff record every result (staffroom delivery · who does what, in order)*

Solid arrows happen in the system. Dashed arrows are spoken or in person. Time runs downward.\
Faculty · System records · Authorised staff · Cooks and chefs · Aayama\
in person\
Places order · delivery chosen\
PLACED · on the board\
Accepts; reads · the order aloud\
Cook the order · no screen\
Marks ready; · groups a trip\
READY\
Sent with Aayama · says where + cash\
OUT\_FOR\_DELIVERY\
Takes the trip · no device\
Delivers food · collects due cash\
Pays if due · may tap Received\
Reports back · with any cash\
Records result · and any cash\
DELIVERED or · DELIVERY\_FAILED

The faculty member's "Received" tap and the staff member's record race safely: the order row is locked, so whichever arrives first makes it DELIVERED and the second gets 409 `ALREADY_DELIVERED`. For a pay-on-delivery order, staff record the cash and DELIVERED in one transaction; until then the approved rule keeps the order OUT\_FOR\_DELIVERY (see X-8).

### Payment lifecycle

In the pilot, payment follows the static UPI QR lifecycle drawn in the Phase 0 section above: faculty claims set VERIFICATION\_PENDING, and only staff verification sets PAID. In dev and demo, the approved SIMULATED gateway lifecycle runs unchanged beside it. The offline rules, waivers, refund triggers and reconciliation stay as approved; refunds of verified UPI payments are returned by the canteen and recorded by staff.

## API endpoints and permissions

Eleven endpoints change (one is renamed), twelve are added and two are removed. Every other approved endpoint, convention, error format and status code stays as it is.

| Method | Path | Status | Who may call it | What it does |
| --- | --- | --- | --- | --- |
| POST | `/api/v1/orders/quote` | Changed | Student, faculty | Also checks the launch settings, the fulfilment allowed for the caller's role, and which payment options are switched on for the outlet |
| POST | `/api/v1/orders` | Changed | Student (only while student ordering is on), faculty (while faculty ordering is on) | Body gains `fulfilment_type`; `payment_method` is ONLINE, UPI\_QR, PAY\_AT\_COUNTER or PAY\_ON\_DELIVERY; stores `place_by_at`; refused with 403 `ORDERING_CLOSED_FOR_ROLE`, 422 `FULFILMENT_NOT_ALLOWED` or 422 `PAYMENT_METHOD_OFF` (including while QR payments are paused) |
| GET | `/api/v1/orders/{id}/payment-instructions` | New | Owner of the order | Amount, payee name, order number, hold expiry and the canteen QR image (served from the private bucket; DEMO QR in dev and demo) |
| POST | `/api/v1/orders/{id}/payment-claim` | New | Owner of the order | "I've paid", with an optional `claim_reference`; sets VERIFICATION\_PENDING only; allowed from PENDING (inside the hold) or UNPAID; idempotent |
| POST | `/api/v1/students/register` | Changed | New student | Refused with 403 `STUDENT_SIGNUP_CLOSED` while sign-up is closed |
| GET | `/api/v1/settings/public` | Changed | Any signed-in user | Adds the launch settings, `delivery.enabled`, `payment.upi_qr_enabled`, `payment.cash_allowed` and, per outlet, whether QR payments are paused |
| GET | `/api/v1/orders/{id}` | Changed | Owner of the order | No delivery OTP; adds trip status, `recipient_confirmed_at`, claim time and "verified by the canteen" time |
| POST | `/api/v1/orders/{id}/confirm-received` | New | Faculty (own DELIVERY order) | OUT\_FOR\_DELIVERY to DELIVERED only when payment is PAID or WAIVED; otherwise 409 `PAYMENT_NOT_RECORDED`; never changes payment; idempotent |
| POST | `/api/v1/orders/{id}/report-problem` | New | Faculty (own DELIVERED or DELIVERY\_FAILED order) | Stores the problem note; notifies the owner; changes no status |
| GET, PATCH | `/api/v1/vendor/outlet` | Changed | Owner, authorised staff | Adds the `qr_payments_paused` switch beside open, close and pause orders |
| GET | `/api/v1/vendor/payments/verification-queue` | New | Owner, authorised staff | Claimed payments of their outlet, oldest first: order number, faculty name, expected amount, claim time, claim reference, `place_by_at` |
| POST | `/api/v1/vendor/orders/{id}/verify-payment` | New | Owner, authorised staff | UPI only; always writes method UPI\_DIRECT. Body: `amount_confirmed_paise`, `credited_at`, `upi_reference` or `verification_note`, optional `payer_name_seen`. Before `place_by_at`: PAID and PLACED; at or after: PAID, order CANCELLED (SLOT\_PASSED\_BEFORE\_VERIFICATION) and refund owed, returned as `outcome`. Idempotency-Key required; 409 `ALREADY_PAID`, 409 `UPI_REFERENCE_ALREADY_USED`, 422 `AMOUNT_MISMATCH` |
| POST | `/api/v1/vendor/orders/{id}/payment-not-found` | New | Owner, authorised staff | Note required; payment stays VERIFICATION\_PENDING; faculty notified |
| GET | `/api/v1/vendor/follow-ups` | New | Owner, authorised staff | Claims past the follow-up time or past `place_by_at`, unpaid OUT\_FOR\_DELIVERY orders, refunds owed, and payments verified without a reference match |
| POST | `/api/v1/vendor/refunds/{id}/record-return` | New | Owner, authorised staff | Records the money returned with its UPI reference (or cash with a note); refund SUCCEEDED, payment REFUNDED |
| POST | `/api/v1/vendor/orders/{id}/cancel` | Changed | Owner (and approved roles as before) | Also allowed at AWAITING\_PAYMENT for a claimed QR payment, with reason "payment not received", after the follow-up time and at least one Not found yet note; otherwise 409 `NOT_CHECKED_YET` |
| POST | `/api/v1/vendor/orders/{id}/handover` | Changed | Owner, authorised staff | Hands over only when PAID or WAIVED; optional `cash_received_paise` writes CASH if cash is allowed; UPI must already be verified |
| GET, POST, PATCH | `/api/v1/vendor/delivery-carriers` | New | GET: owner, authorised staff. POST, PATCH: owner | Keep the carrier list; deactivate instead of delete |
| POST | `/api/v1/vendor/delivery-runs` | Changed | Owner, authorised staff | Create a trip from READY delivery orders with `carrier_id` (replaces runner) |
| POST | `/api/v1/vendor/delivery-runs/{id}/dispatch` | Renamed from `/depart` | Owner, authorised staff | Orders become OUT\_FOR\_DELIVERY; returns a trip summary sized for reading aloud, with cash to collect only if cash on delivery is allowed |
| POST | `/api/v1/vendor/orders/{id}/record-delivered` | New (replaces `/deliver`) | Owner, authorised staff | Optional `cash_received_paise` from Aayama writes CASH (if allowed); records payment and DELIVERED in one transaction; refused with 409 `PAYMENT_NOT_RECORDED` while payment is not PAID or WAIVED; Idempotency-Key required |
| POST | `/api/v1/vendor/orders/{id}/delivery-failed` | Changed | Owner, authorised staff (was runner, owner) | Reason required; food returns to the counter |
| GET | `/api/v1/vendor/runner/orders` | Removed | Not applicable | No runners sign in |
| POST | `/api/v1/vendor/orders/{id}/deliver` | Removed | Not applicable | Replaced by `record-delivered` |
| PUT | `/api/v1/admin/outlets/{id}/payment-qr` | New | Admin only | Upload the canteen QR image and payee name; audit-logged; refused in dev and demo unless the image is marked DEMO |
| GET, PATCH | `/api/v1/admin/settings/{key}` | Unchanged path, new keys | Admin only | Launch and payment settings are changed here with a reason; `launch.student_ordering_enabled` refuses `true` with `APPROVAL_REQUIRED` until the approval is recorded |

**How the launch check is enforced.** The check lives in `services/orders.py`, not in the router and not in React. `ensure_ordering_open(user, fulfilment_type)` reads the launch settings straight from the database, bypassing the approved 30-second settings cache, so a change applies on the very next request, and every path that creates an order or a quote calls it before any lock is taken. A request sent straight to the API, with a valid token and a hand-written body, is refused the same way as one from the UI. Routes with no ordering effect (menu, outlets, history, profile) stay open to students, so their portal can still be developed and shown.

## Role and permission matrix

Five account types can sign in: student, faculty, owner, authorised staff and admin. Cooks, chefs and Aayama have no access of any kind. Rows marked *(changed)* differ from the approved Phase 1 matrix; the Runner column is gone.

| Capability | Student | Faculty | Owner | Authorised staff | Admin |
| --- | --- | --- | --- | --- | --- |
| Browse menu, see open outlets | Yes | Yes | Own outlet | Own outlet | Yes |
| Place pickup order *(changed)* | Only while student ordering is on | Yes, while faculty ordering is on | No | No | No |
| Place delivery order | No | Yes, while delivery and faculty ordering are on | No | No | No |
| See the canteen QR and tap I've paid (sets VERIFICATION\_PENDING only) *(new)* | Own orders, when ordering is on | Own orders | No | No | No |
| Pay online (gateway), retry, see own payments and refunds | Own orders | Own orders | No | No | View all |
| Cancel own order inside the window | Yes, before claiming payment | Yes, before claiming payment | No | No | No |
| Confirm a delivery was received (never changes payment) *(new)* | No | Own orders | No | No | No |
| Report a problem with a delivery *(new)* | No | Own orders | No | No | No |
| See live order board | No | No | Yes | Yes | Monitor all |
| Verify a UPI payment (`verify-payment`, writes PAID) *(new)* | No | No | Yes | Yes | No (views claims only) |
| Record cash received at handover or from Aayama (writes PAID) *(changed)* | No | No | Yes | Yes | No |
| Mark a claimed payment Not found yet *(new)* | No | No | Yes | Yes | No |
| Pause or resume QR payments for the outlet *(new)* | No | No | Yes | Yes | Yes |
| Cancel a claimed order as "payment not received" *(new)* | No | No | Yes, after the follow-up time and a Not found yet note | No | Yes |
| Record a refund returned by the canteen *(new)* | No | No | Yes | Yes | No |
| Accept, reject, start preparing, mark ready | No | No | Yes | Yes | No |
| Scan QR, hand over (payment PAID or WAIVED) | No | No | Yes | Yes | No |
| Create and send a delivery trip with a carrier *(changed)* | No | No | Yes | Yes | No |
| Record Delivered (payment PAID or WAIVED) or Not delivered *(changed)* | No | No | Yes | Yes | No |
| Cancel with reason at PLACED or ACCEPTED | No | No | Yes | Yes (if the outlet setting allows) | Yes |
| Cancel with reason at PREPARING | No | No | Yes | No | Yes |
| Edit menu, prices, photos, slot capacity | No | No | Yes | No | Yes |
| Toggle availability, pause orders, open or close outlet | No | No | Yes | Yes | Yes |
| Keep the delivery carrier list *(new)* | No | No | Yes | View only | Yes |
| Upload or change the canteen UPI QR and payee name *(new)* | No | No | No | No | Yes |
| Waive a payment (writes WAIVED) | No | No | Yes | No | Yes |
| Request a discretionary refund | No | No | Yes | No | No |
| Approve refunds, retry failed gateway refunds | No | No | No | No | Yes |
| Status corrections | No | No | Three listed cases | No | Any, with reason |
| Manage outlet staff accounts | No | No | Own outlet | No | Yes |
| Change launch and payment settings *(new)* | No | No | No | No | Yes, with reason; student ordering only after approval is recorded |
| Users, outlets, locations, other settings, reconciliation, audit log | No | No | No | No | Yes |

PAID can be written only by `verify-payment`, by `handover` or `record-delivered` when cash is recorded, and, in dev and demo, by a verified gateway webhook or gateway status check. Every one of these is a staff or server action; no faculty or student endpoint writes PAID.

The checks run in the approved layers: valid token and ACTIVE account, then role, then staff permission, then ownership and outlet scope in the service, then the state machine. The launch check is one more service-layer rule, run before any order or quote is created.

## Launch configuration, feature flags and audit logging

The launch settings are ordinary rows in the approved `settings` table. They therefore inherit its validation, audit and approval tracking, and no new mechanism is needed.

### Launch settings

| Key | Values | Pilot deployment default | Dev and demo default | Change rules |
| --- | --- | --- | --- | --- |
| `launch.faculty_ordering_enabled` | true, false | true | true | Admin, with reason |
| `launch.student_ordering_enabled` | true, false | false | true in dev (so student flows are tested); false in demo until you choose | Admin, with reason; `true` refused until the college approval is recorded on this key |
| `launch.student_signup_enabled` | true, false | false | true in dev | Admin, with reason |
| `delivery.enabled` | true, false | false until delivery is approved | true | Admin, with reason |

### How the flags are enforced

1. **Server first:** `ensure_ordering_open` in the service layer is the only gate that counts. It runs inside quote, place order and student registration.
2. **Existing orders are never stopped:** the flags are checked when an order is created, never on later transitions, payments, refunds or handovers. Switching a flag off cannot strand anyone's money or food.
3. **UI follows the server:** the portals read `/settings/public` and show "not open yet" instead of a checkout. This is for honesty and convenience only; removing it would not open ordering.
4. **No deploy needed:** flipping a flag is a database change through the admin dashboard, effective on the next request.
5. **Seeded per project:** the seed script writes different defaults for dev, demo and the pilot deployment (which project hosts the pilot is open question X-10), and never copies them between projects.

### Audit logging additions

The approved `audit_log` table and its append-only trigger are unchanged; these are new `action` values.

| Action | Written when | `before` and `after` hold |
| --- | --- | --- |
| `SETTING_CHANGED` (existing) | Any launch or payment setting changes | Key, old and new value, reason |
| `SETTING_APPROVAL_RECORDED` (existing) | College approval recorded on student ordering | Approver, date, reference |
| `LAUNCH_ORDER_REFUSED` | A request is refused by the launch gate | Role, endpoint, flag that refused it (no request body) |
| `PAYMENT_CLAIMED` | Faculty taps I've paid (each tap) | Order, amount, claim reference, time |
| `PAYMENT_VERIFIED` | Staff verify a UPI payment or record cash | Order, amount, method, channel, credit time, UPI reference or note, payer name seen, staff member, outcome (PLACED, or CANCELLED with refund owed) |
| `PAYMENT_NOT_FOUND` | Staff mark a claim Not found yet | Order, note, staff member |
| `QR_PAYMENTS_PAUSED` | Owner or staff pause or resume QR payments for the outlet | Outlet, old and new value, staff member, reason |
| `PAYMENT_QR_CHANGED` | The admin uploads or changes the canteen QR or payee name | Old and new payee name, image path, reason |
| `REFUND_RETURN_RECORDED` | Staff record money returned by the canteen | Refund, amount, return reference, staff member |
| `DELIVERY_TRIP_DISPATCHED` | Staff send a trip | Trip, carrier, orders, staff member |
| `DELIVERY_RESULT_RECORDED` | Staff record Delivered or Not delivered | Order, outcome, carrier, staff member, cash recorded |
| `DELIVERY_CONFIRMED_BY_RECIPIENT` | Faculty taps I received it | Order, time |
| `DELIVERY_PROBLEM_REPORTED` | Faculty reports a problem | Order, note |
| `CARRIER_CHANGED` | A carrier is added, renamed or deactivated, or a trip's carrier is corrected | Old and new values, reason |

Refused launch attempts are logged so the admin can see whether students are trying to order before launch. They are rate-limited in the log (one row per user per hour) to stay within the free database size.

## Testing strategy

Every backend test runs twice: once as the faculty pilot (student ordering off) and once with all roles on. That proves today's launch is safe and tomorrow's student launch already works. Tests still run only in the isolated `app_test` schema with the approved safeguards.

| Layer | What is tested | Configurations |
| --- | --- | --- |
| Unit: `domain/policies.py` | Every role × fulfilment × launch-flag combination returns allow or the exact refusal code | Table-driven, all combinations |
| Unit: `domain/order_states.py` | The approved 14 × 14 × actor test, updated: no runner actor; faculty may move OUT\_FOR\_DELIVERY to DELIVERED; authorised staff may dispatch and record results | One |
| Integration: launch gate | AC-L-01 to AC-L-07: direct API calls with valid student tokens are refused; nothing is written; flag changes take effect on the next request; existing orders finish | Pilot and all roles |
| Integration: faculty | AC-F-01 to AC-F-03 and AC-D-01 to AC-D-07: pickup and delivery, online (simulated) and offline, failed delivery and counter fallback, faculty confirmation, cash recorded with delivery | Pilot and all roles |
| Integration: student | The full approved student suite (order, pay, QR pickup, cancel, refund) | All roles only; in pilot it must all return 403 |
| Integration: permissions | AC-P-01 to AC-P-03, plus every vendor endpoint called by faculty, students and the wrong outlet's staff | Both |
| Concurrency | The approved races, plus: staff record Delivered while the faculty member taps I received it at the same moment (exactly one DELIVERED row in history) | Both |
| Frontend (Playwright) | Faculty checkout with both fulfilment options; vendor trip screen readable on a phone; the student portal shows "not open yet" when the server says so | Both, by stubbing `/settings/public` |
| Activation rehearsal | On the demo project: record a DEMO approval, open sign-up, switch student ordering on, place a student order, switch it off, check the open order completes | Manual checklist before any real student launch |
| Canteen dry run | Authorised staff run the operating procedure with DEMO orders while you play faculty; time each step and note anything that needs a voice instruction we did not plan for | Manual, before the pilot |

**Static QR payment tests.** AC-Q-01 to AC-Q-18 run as integration tests in both configurations, with direct API calls: a faculty token can never reach PAID, a second verify returns 409, a reused UPI reference is refused, the expiry job leaves claimed payments alone, a verification after place\_by\_at cancels with a refund owed and never places the order, and verify and "I received it" racing on one order still give one payment record and one DELIVERED row. A unit test checks that no code path outside `verify-payment`, `handover`, `record-delivered` and the gateway webhook or gateway status check can write PAID, and that no faculty or student endpoint can reach any of them.

The permission and launch tests call the API directly with hand-made requests. A test that only clicks through the UI cannot prove server enforcement.

## Faculty-first deployment plan

The pilot goes live only after four gates, and students follow only after a fifth. No dates are set: each gate depends on a college or canteen answer we do not have yet.

*Diagram: Students launch only after a successful faculty pilot and a recorded approval (deployment roadmap · 5 phases, 4 gates)*

1 Build every role · Phases 2 to 9: faculty, student, vendor and admin portals, backend, simulator and tests. · Every backend test runs twice: as the faculty pilot and with all roles on.\
Gate: all tests pass in both launch configurations\
2 Demo rehearsal (demo project, DEMO data) · Show the college; canteen staff dry-run the operating procedure while you play faculty. · Settle C-1 to C-13 with the college and the canteen.\
Gate: written college approval of a faculty pilot, recorded (C-1)\
3 Pilot setup · Demo project converted to the pilot (X-10); admin adds faculty, staff, carriers and the QR. · Faculty on; students off; delivery per C-4; canteen UPI QR with staff checks; gateway off.\
Gate: go-live checklist signed off by you and the admin\
4 Faculty pilot (live) · Daily: verification queue and follow-ups cleared, day-close UPI count, faculty feedback. · Rollback: pause the outlet or switch faculty ordering off; open orders still finish.\
Gate: pilot success criteria met and student activation approved (C-16, C-17)\
5 Student activation · Record the approval, open student sign-up, then switch student ordering on. · No rebuild or migration; switching it off again blocks only new student orders.

The phases are in order but not drawn to time. Phase 4, highlighted, is the first moment real faculty orders real food.

**Go-live checklist (gate before phase 4)**

- [ ] College approval of the faculty pilot recorded (C-1), with the pilot dates
- [ ] Faculty accounts created from the approved list (C-2); staffrooms entered (C-3)
- [ ] Authorised staff accounts created, one per person (C-9); canteen device tested (C-10)
- [ ] Carrier list holds the real Aayama entries, if C-12 allows names
- [ ] Launch settings checked: faculty on, student ordering off, student sign-up off
- [ ] `delivery.enabled` set according to C-4; `payment.online` off; `payment.cash_allowed` according to C-22
- [ ] Canteen's approved UPI QR and payee name uploaded by the admin (C-11); `payment.upi_qr_enabled` on; the QR scanned in GPay, PhonePe and Paytm without paying, and what each app pre-fills recorded
- [ ] Staff who verify payments can open the canteen's UPI account on the canteen device (C-19)
- [ ] Every setting marked DEMO DEFAULT either approved or consciously accepted for the pilot
- [ ] Canteen dry run done, including a claimed payment, a Not found yet and a refund owed; the operating procedure printed for staff if the canteen wants it (the procedure, not order tickets)

**Converting the demo project into the pilot project (X-10)**

1. Export a full backup of the demo database and verify it by restoring it into a scratch schema in the dev project.
2. Move demonstrations to the dev project, using synthetic data only.
3. Remove all DEMO data from the converted project: DEMO users, outlet, menu, staffrooms, carriers, orders, payments and the DEMO QR.
4. Rotate every credential: database password, Supabase secret key, JWT signing key (a new ES256 key), internal jobs token and any webhook secret; update the backend `.env` only.
5. Verify production settings: pilot defaults from the launch table, `payment.online` off, LIVE locked, CORS limited to the pilot web address, Data API exposure still closed, RLS still on with no policies.
6. Disable demo seed scripts and test jobs against the project: `seed_demo.py` refuses to run unless the target is dev or demo, the `app_test` runner keeps its approved dev-only check, and `JOBS_LOCAL_LOOP` stays off.
7. Re-run the go-live checklist above against the converted project before the first real faculty account is created.

No paid third Supabase project is introduced without your explicit approval.

**Rollback.** Pause new orders or switch faculty ordering off from the admin dashboard. Orders already placed complete normally, and refunds keep their approved rules.

## Assumptions and unresolved college decisions

These are the remaining approval questions. Nothing below is treated as true. Until each item is decided, the system uses the value in the last column, labelled DEMO. The 17 approved Phase 0 assumptions still stand; C-3, C-4, C-14 and C-17 restate four of them because the faculty pilot depends on them first.

| ID | Decision needed | Who decides | Until decided |
| --- | --- | --- | --- |
| C-1 | Approval of a faculty-only pilot, its dates and the admin contact | College | Build and demo only; nothing goes live |
| C-2 | Which staff may order (all teaching staff, a department, a named list) and how they are verified | College | Admin creates each faculty account by hand |
| C-3 | Approved staffroom locations (approved assumption 5) | College | DEMO Staffroom A and B |
| C-4 | Whether staffroom delivery is allowed, and its hours, slots and cutoff (approved assumption 6) | College and canteen | `delivery.enabled` off in the pilot; pickup only |
| C-5 | Who Aayama is: how many people, which hours, whether they can leave the canteen during the rush | Canteen | One DEMO carrier named "DEMO Aayama" |
| C-6 | Whether Aayama may collect cash on delivery, and any limit per trip | College and canteen | No cash on delivery; faculty pay by the canteen QR |
| C-7 | How long Aayama waits at a staffroom before bringing food back | Canteen | An operating-procedure line marked DEMO (10 minutes, the old demo value) |
| C-8 | Most orders Aayama can carry in one trip | Canteen | No limit in software; staff decide each trip |
| C-9 | Which canteen staff are authorised to use the dashboard, and how many accounts | Canteen | One owner and one authorised staff DEMO account |
| C-10 | Which device the canteen uses (its own phone, tablet or computer), its internet connection, and whether several staff share it | Canteen | Any browser; vendor sessions end after a DEMO 30 minutes of inactivity |
| C-11 | Permission to show the canteen's existing static UPI QR in SreyasEats, who supplies the image, and the payee name to display | College and canteen | Non-payable DEMO QR in dev and demo; no QR in the pilot |
| C-12 | Whether the carrier's name may be stored, and whether faculty may see it | College | Stored for staff and admin only; faculty see "Out for delivery" |
| C-13 | Whether faculty pickup uses the normal counter queue or a separate one | Canteen | Normal counter, same QR process |
| C-14 | Refund, no-show and cancellation rules for faculty (approved assumptions 10 and 11) | College and canteen | Approved demo defaults |
| C-15 | Whether a faculty member's "I received it" settles a delivery dispute | College | Recorded as evidence; the admin decides each dispute |
| C-16 | What counts as a successful faculty pilot, and who approves student activation | College | No activation without a recorded approval |
| C-17 | How students are verified (approved assumption 4) | College | Admin approval of each student account, in dev and demo only |
| C-18 | Whether college staff data from the pilot may be kept, for how long, and the privacy notice for faculty | College | Minimal fields; privacy notice drafted in Phase 10 (approved) |
| C-19 | Who may see the canteen's UPI account to verify payments, on which device, and whether that device can stay with the dashboard during service | Canteen | Verification by the owner account only, in DEMO |
| C-20 | How quickly claims must be checked, and who contacts faculty about payments not found | Canteen | 15-minute follow-up (DEMO); the owner contacts faculty |
| C-21 | How the canteen returns money owed (UPI back to the payer or cash), and how quickly | College and canteen | Refund owed shown on the follow-up list until recorded |
| C-22 | Whether cash is accepted at the counter, on delivery, both or neither (`payment.cash_allowed`) | College and canteen | NONE in the pilot |
| C-23 | Whether SreyasEats may later generate an amount-filled UPI QR from the canteen's UPI ID, after testing | Canteen, then you | Not used; only the canteen's own static QR |
| C-24 | Whether the canteen's UPI ID is a personal or a merchant (business) account, which affects app limits and what its statement shows | Canteen | Treated as unknown; staff verify by amount, time and reference |

## Contradictions with the approved documents

The review found 19 places where the faculty-first decisions conflict with approved text. All are resolved in this proposal: X-7, X-8 and X-10 by your decisions of 16 December 2026, and X-15 to X-19, which the static QR decision created, by the design above. X-12 is a scheduling note.

| ID | Approved text says | Faculty-first decision says | Resolution |
| --- | --- | --- | --- |
| X-1 | Runners carry a phone, see their assigned orders and act in the app | Aayama has no phone, app or account | RUNNER removed; staff record trips and results; Aayama is a name on the carrier list |
| X-2 | Delivery confirmed by a 4-digit OTP entered by the runner | Nobody at the staffroom uses the system | OTP removed. Proof is the staff record plus the faculty member's optional "I received it"; disputes go through the problem report and admin corrections |
| X-3 | Students order pickup, faculty order delivery | Faculty choose delivery or pickup | Faculty may use either; the rule moves to `domain/policies.py` |
| X-4 | Faculty see delivery-eligible items only (FR-F-02) | Faculty can pick up | Pickup-only items are blocked only when delivery is chosen |
| X-5 | Students sign themselves up | Students cannot order in the pilot | Sign-up closed by `launch.student_signup_enabled` until activation |
| X-6 | Pilot goals and MVP centre on the student lunch rush | First users are faculty | Pilot measures are taken on faculty orders |
| X-7 | Online payment is preferred and on by default in SIMULATED mode | The pilot serves real food | **Resolved 16 Dec 2026.** The pilot uses the canteen's static UPI QR with staff verification; no gateway; SIMULATED stays in dev and demo |
| X-8 | The runner collects cash, records it, then enters the OTP | Staff record the delivery after Aayama returns | **Resolved 16 Dec 2026, Option A.** DELIVERED still needs PAID or WAIVED; unpaid deliveries stay OUT\_FOR\_DELIVERY on a follow-up list |
| X-9 | The server refuses DELIVERY\_FAILED before the runner wait | Aayama reports back whenever he returns | Wait becomes an operating-procedure instruction; setting retired |
| X-10 | Two Supabase projects, dev and demo, using both free slots | A real pilot needs real data kept apart from DEMO data | **Resolved 16 Dec 2026.** Convert the demo project with the written safeguards; demos move to dev; no paid third project without your approval |
| X-11 | Cancellation table has a Runner column | No runners | Runner column removed; authorised staff may mark DELIVERY\_FAILED |
| X-12 | Phase 2 plan puts the student experience first | Faculty are the first users | Student design stays; faculty checkout, the QR payment screen and the vendor verification queue get equal priority later |
| X-13 | Faculty see the runner's name (FR-F-06) | Aayama has no account | Name hidden from faculty until C-12 is decided |
| X-14 | Phase 0 has a delivery on/off switch, but Phase 1's 18 keys omit it | Delivery may not be approved at launch | Pre-existing gap fixed by `delivery.enabled` |
| X-15 | PAID is set only by a verified webhook, a gateway check, or an offline payment recorded at handover | Staff verify a QR payment before the order is placed | Staff verification is the offline-recording rule applied earlier. It is still a server-side record by authorised staff, never a customer action |
| X-16 | Refund statuses only follow a gateway payment; refunds are automatic through the gateway | A verified UPI payment has no gateway | Refund triggers stay the same, but the refund is owed and returned by the canteen; REFUND\_PENDING and REFUNDED now also cover these |
| X-17 | An unpaid online order becomes PAYMENT\_EXPIRED when the hold ends | Faculty claim, then wait for staff | The hold stops at the claim; claimed payments never expire on their own and go to follow-up instead. A verification after place\_by\_at cancels the order with a refund owed rather than placing it |
| X-18 | Vendor staff never see AWAITING\_PAYMENT orders | Staff must verify claimed payments | Claimed orders appear only in a separate verification queue, never on the kitchen board |
| X-19 | Reconciliation compares our records with the gateway's daily | No gateway in the pilot | Daily day-close compares the verified UPI total with the canteen's UPI statement; unmatched credits are resolved by the owner with a note (existing OFFLINE\_COUNT\_MISMATCH) |

## Impact on Phase 2 frontend work

The committed Steps 1 to 5 (design system) are unaffected. The Step 6 code written to your laptop, still unreviewed and uncommitted, has six places that describe the old faculty and runner model. Nothing has been edited; after you approve this revision, I'll list the exact fixes as part of Step 6 so you review and commit one consistent version.

| File | What it says now | What it should say after approval |
| --- | --- | --- |
| `portals/faculty/FacultyMenuPage.tsx` | "Order to your staffroom"; "Confirm with your one-time code"; menu in delivery mode (pickup-only items hidden) | Delivery or pickup choice; no OTP wording; pickup-only items shown with a note |
| `auth/roles.ts` | Faculty blurb mentions a one-time code | Staffroom delivery or canteen pickup |
| `pages/LandingPage.tsx` | "Faculty get staffroom delivery" | Faculty choose delivery or pickup; student ordering opens later |
| `portals/vendor/VendorBoardPage.tsx` | Buttons "Assign runner" and "Enter delivery code" | "Send with Aayama" and "Record delivery result" |
| `demo/orders.demo.ts` | All faculty DEMO orders are deliveries; one is PAY\_ON\_DELIVERY | Add a DEMO faculty pickup order; keep the rest |
| Student portal (`StudentMenuPage.tsx` and layout) | Ordering looks open | A DEMO "Student ordering opens after college approval" state, driven later by `/settings/public` (Phase 3 wiring) |

These are wording and demo-data changes inside the same files, not a new step. The faculty QR payment screen, the "Payment verification pending" state, and the vendor verification queue and follow-up list are new screens; they are built in the later checkout and vendor phases, not added to Step 6. Step 7 (responsive and accessibility pass) stays unchanged and still waits for your approval.
