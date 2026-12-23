# SreyasEats — Phase 0: Product Requirements & Workflows

*Tap. Order. Eat.* · Dec 15, 2026 B. Rohan

**Revision 3 (15 Dec 2026).** SreyasEats supports two ways to pay for students and faculty: online prepayment (preferred) and offline payment. Online payments are **SIMULATED** during development. Real gateway integration stays switched off until the college and the vendor approve it. This revision also fixes eight inconsistencies found in review; see the change log at the end. Revision 3 tightens cancellation permissions and makes every timing and policy an admin-configurable demo default.

## Phase 0 in one minute

Phase 0 settles what SreyasEats does and how every order and payment behaves before any code exists. Changing a sentence here costs minutes; changing a database schema after launch costs days. Every requirement below later becomes a database table, an API endpoint, a screen or a test.

Concepts you will use throughout the project:

- **PRD (Product Requirements Document):** the single source of truth for scope. If a feature is not in the PRD, we do not build it without discussing it first.
- **User story and acceptance criteria:** "As a student, I want to see when my food is ready so that I do not wait at the counter." Acceptance criteria are the testable conditions, and they become our test cases in Phase 9.
- **State machine:** an order is always in exactly one state and can only move along allowed transitions. In code this becomes an `order_status` enum plus a server-side transition check. Payment has its own, separate state machine.
- **Payment gateway and webhook:** the gateway (or, in development, our payment simulator) calls our FastAPI server directly to report a result. Only this signed server-to-server message can mark a payment as successful; the browser's success page never does.
- **Idempotency:** handling the same request twice has the same effect as handling it once. This is how we guarantee nobody is charged twice and no order is created twice.
- **Reconciliation:** regularly comparing our payment records with the gateway's records (and with the vendor's cash count) to catch any mismatch.
- **MVP (Minimum Viable Product):** the smallest version that survives one real lunch rush. Everything else is marked Later.
- **Edge case:** what happens when reality is messy (sold out, no-show, failed payment, dead phone battery). Designing these now is how we avoid fake functionality.
- **Assumptions log:** anything that depends on Sreyas management is marked as needing approval, and uses data labelled DEMO until it is confirmed.

Conventions in this document: requirement IDs such as FR-S-04 (Functional Requirement, Student, number 4) let later code and tests point back to a requirement. A **demo value** is a placeholder number we will replace with a real one agreed with the canteen or the college. **SIMULATED** marks anything payment-related that imitates a real gateway without moving real money.

## Product requirements

SreyasEats lets students pre-order canteen food for counter pickup and lets faculty order to approved staffrooms, paying online in advance or offline at handover. The canteen prepares against a known queue instead of a crowd.

### Problem (hypotheses to validate)

- Students may lose a large part of a short break waiting in the canteen queue.
- Vendors cannot predict lunch demand, which leads to waste or early sell-outs.
- Faculty may be unable to leave staffrooms between classes to buy food.
- Handling cash at the counter during the rush slows every handover.

These are hypotheses, not facts. Before the college pitch we collect real evidence: time the queue on a few days and run a short student and faculty survey. We never present invented statistics.

### Pilot goals

Targets get set after we measure a baseline.

| Goal | Measure | Source of the number |
| --- | --- | --- |
| Shorter wait | Median minutes from arrival at counter to food in hand | READY and COLLECTED timestamps, compared with manual baseline timing |
| Vendor keeps up | Share of orders accepted within 5 minutes (demo value) | accepted\_at minus placed\_at |
| Reliable pickups | No-show rate | NO\_SHOW orders divided by READY orders |
| Faster handover | Share of orders paid online | Payment method on completed orders |
| Payments work | Online payment success rate; refunds completed | Payment attempts; refund records |
| Adoption | Weekly active ordering users | Distinct users who placed an order that week |

### Roles

| Role | Who | Signs in at | Core job |
| --- | --- | --- | --- |
| Student | Enrolled Sreyas students | Student login page | Order for counter pickup; pay online or at the counter |
| Faculty | Staff approved by the admin | Faculty login page | Order for staffroom delivery; pay online or on delivery |
| Vendor | Canteen owner, counter staff and delivery runners (separate permissions) | Vendor login page | Run orders, payments at handover, menu and capacity |
| Super admin | Person nominated by the college | Admin login page (not linked publicly) | Manage users, outlets, locations, payments, refunds and settings |

Separate login pages, one authentication system: every account has exactly one role (vendor accounts also have a staff permission level), and the backend checks it on every request. The frontend hiding a button is never the security boundary.

### Functional requirements

**Student**

- FR-S-01 Sign up and sign in; view and edit profile.
- FR-S-02 Browse the menu by outlet and category; see price (₹), veg or non-veg, availability and typical prep time.
- FR-S-03 Search items by name and filter by category and veg or non-veg.
- FR-S-04 Cart holds items from one outlet only, with per-item quantity limits.
- FR-S-05 Choose a pickup slot that still has capacity.
- FR-S-06 Choose how to pay: **Pay online** (preferred, shown first) or **Pay at counter** (cash or UPI to the vendor).
- FR-S-07 For online payment, pay inside a time-limited hold; the order reaches the vendor only after the server verifies the payment.
- FR-S-08 Retry a failed online payment within the hold without creating a second order or a second charge.
- FR-S-09 Track order status, payment status and any refund status.
- FR-S-10 Receive a QR pickup token and a 4-digit pickup code once the order is accepted; an online-paid order is collected without paying again.
- FR-S-11 Cancel within the cancellation rules, with an automatic refund when an online-paid order is cancelled before cooking.
- FR-S-12 View order history and reorder a past order.

**Faculty**

- FR-F-01 Sign in with an admin-created or admin-approved account.
- FR-F-02 Browse, search and build a cart (same menu, delivery-eligible items only).
- FR-F-03 Choose an approved staffroom location and a delivery slot; save a default location.
- FR-F-04 Choose how to pay: **Pay online** (preferred) or **Pay on delivery** (cash or UPI to the runner).
- FR-F-05 Online payment follows the same hold, verification and retry rules as students.
- FR-F-06 Track order, delivery, payment and refund status, including the runner's name.
- FR-F-07 Confirm delivery with a one-time code (OTP) or QR; an online-paid order needs only the OTP.
- FR-F-08 If delivery fails, collect the order at the counter before the fallback deadline.
- FR-F-09 View order history; cancel within the rules.

**Vendor**

- FR-V-01 Sign in; open and close the outlet.
- FR-V-02 Live order board with All, Pickup and Delivery filters, plus payment filters (Paid online, Due at counter, Due on delivery, Refund issues).
- FR-V-03 Every order card shows its payment method and payment status as a clear badge.
- FR-V-04 Accept, or reject with a reason; rejecting an online-paid order triggers an automatic full refund.
- FR-V-05 Move orders to Preparing and Ready.
- FR-V-06 Verify pickup by scanning the QR or entering the code; collect and record payment only when the badge says payment is due.
- FR-V-07 Group delivery orders, assign a runner, confirm with OTP; runners record payment only for pay-on-delivery orders.
- FR-V-08 Handle failed deliveries through counter fallback collection.
- FR-V-09 Manage menu items, prices, photos and availability.
- FR-V-10 Set slot capacity and pause new orders.
- FR-V-11 Permissions differ for owner, counter staff and runner.
- FR-V-12 View daily analytics and an end-of-day payment summary (online, counter cash, counter UPI, on-delivery cash, on-delivery UPI, refunds).

**Super admin**

- FR-A-01 Manage students and faculty (approve, deactivate, unblock).
- FR-A-02 Manage vendors, outlets and vendor staff permissions.
- FR-A-03 Manage approved staffroom locations.
- FR-A-04 Configure pickup, delivery and payment settings (online payments on or off; payment mode stays SIMULATED until approval is recorded).
- FR-A-05 Monitor all orders with their status and payment history.
- FR-A-06 View payments, retry failed refunds, issue partial refunds with a reason, and review the daily reconciliation report.
- FR-A-07 Authorise status corrections; every correction is audit-logged.
- FR-A-08 View reports and export CSV.
- FR-A-09 Manage admin permissions; view the audit log.

### Non-functional requirements

| Area | Requirement |
| --- | --- |
| Performance | Menu loads in under 2 seconds on a typical 4G phone; status changes appear within about 10 seconds |
| Mobile-first | Student and faculty flows work fully on a 360 px wide screen |
| Security | Passwords hashed by the auth provider; role and permission checks on the server; database credentials, the Supabase service-role key and gateway secrets exist only in backend environment variables; HTTPS when deployed |
| Payment safety | A payment becomes PAID only through a verified webhook or a server-side status check with the gateway; never charge twice (one active attempt per order, idempotent processing, duplicates refunded automatically) |
| Payment honesty | Online payments run in SIMULATED mode, clearly labelled on every screen, until approval; no real money moves through SreyasEats before then |
| Privacy | Collect only name, roll or employee ID, email and optional phone; SreyasEats never stores card numbers or UPI PINs |
| Reliability | Every order and payment change is stored with its time, actor and reason, so nothing is lost or silently changed |
| Data | Supabase PostgreSQL is the only database, including for payments |
| Accessibility | WCAG AA colour contrast; tap targets at least 44 px; respect the reduced-motion setting |
| Cost | Free tiers only; Supabase free-tier limits get checked in Phase 1; no paid service without your approval |
| Honesty | Demo data is visibly labelled DEMO; no feature is shown in the pitch until tested |
| Configurability | Every timing, limit and policy is an admin setting stored in the database with a demo default and an allowed range; no business rule is hardcoded |

## Student workflow and pickup

A student goes from the menu to a placed order in a few taps and pays online (preferred) or at the counter. At the counter, the QR token is their proof of order, and an online-paid student never pays again.

### Ordering

1. Sign in at the student login page. A first-time student signs up with name, roll number and email; how we verify they are really a Sreyas student is an open approval item.
2. Home shows open outlets and today's menu. Sold-out items appear greyed out, not hidden, so students know the item exists.
3. Search, or filter by category and by veg or non-veg.
4. Add items to the cart. The cart holds one outlet only, with a per-item limit (demo value: 5) to stop bulk hoarding.
5. At checkout, pick a pickup slot. Only slots that still have capacity and that start after now plus the prep time are shown.
6. Review the items, the total computed by the server, the slot and the cancellation rule.
7. Choose how to pay. **Pay online** is shown first and marked recommended; **Pay at counter** is the alternative.

**If the student pays online:**

8. The server creates the order as AWAITING\_PAYMENT and holds one place in the chosen slot for the payment hold (demo value: 10 minutes). A countdown is shown. The vendor does not see the order yet.
9. The student pays on the gateway page. In development this is the SIMULATED payment page, where the student picks Success or Failure; no real money moves.
10. The gateway (or simulator) sends a signed webhook to FastAPI. Only after FastAPI verifies it does the payment become PAID and the order become PLACED and appear on the vendor's board.
11. If the payment fails, the student can retry within the same hold; the same order is reused, so a retry never creates a second order. If the hold ends without a verified payment, the order becomes PAYMENT\_EXPIRED, the slot place is released, and nothing is charged.

**If the student pays at the counter:**

8. The order is created directly as PLACED with payment UNPAID and goes straight to the vendor.

**Either way:**

12. When the vendor accepts, status becomes ACCEPTED and the student sees the QR token and 4-digit pickup code. They can still cancel until preparation starts; an online-paid order is then refunded in full automatically.
13. If the vendor rejects the order, or does not respond in time, an online-paid order is refunded in full automatically and the student is told.
14. An in-app alert appears when the order is READY.

### Pickup at the counter

1. The student arrives during their slot and opens the order to show the QR.
2. The vendor scans the QR, or types the 4-digit code if the camera fails.
3. The server checks that the token is valid, belongs to this outlet, is READY and has not already been collected.
4. The vendor's screen shows the student's name, the items and one payment badge:
   - **PAID ONLINE**: hand over the food; do not take money.
   - **COLLECT ₹X AT COUNTER**: collect cash or UPI, choose which one, then confirm.
5. The vendor taps "Hand over". The server allows COLLECTED only if payment is PAID (or WAIVED with a reason). The QR then stops working.

Pickup rules:

- Grace period after the slot ends: demo value 15 minutes. After that the order becomes NO\_SHOW.
- An online-paid no-show is not refunded automatically, because the food was cooked; this policy needs college approval.
- The QR holds only a long random token: no name, price or order ID. A shared screenshot reveals nothing, and the token cannot be guessed.
- The vendor can also find an order by its order number, for disputes or a dead phone.

Example acceptance criteria: given a READY online-paid order, when the vendor scans its QR, the screen shows PAID ONLINE and no payment step, and the order becomes COLLECTED. Scanning the same QR again shows "Already collected".

## Faculty workflow and staffroom delivery

Faculty order to a staffroom chosen from the admin's approved list, and pay online (preferred) or on delivery. An order counts as delivered only once the faculty member gives the runner a one-time code. If delivery fails, the food falls back to counter collection instead of being lost.

### Ordering

1. Sign in at the faculty login page. The account is created or approved by the admin, so only verified staff can order delivery.
2. Browse, search and add to the cart. The menu is the same, but items the vendor flags as pickup-only (food that travels badly) cannot be delivered.
3. At checkout, choose a staffroom from the approved list (a default can be saved), then a delivery slot. Slots appear only when the admin has switched delivery on, the slot has capacity, and its cutoff has not passed (demo value: 30 minutes before slot start).
4. Choose how to pay. **Pay online** is shown first and marked recommended; **Pay on delivery** (cash or UPI to the runner) is the alternative.
5. Online: the order waits as AWAITING\_PAYMENT with a slot hold, exactly as for students, and reaches the vendor as PLACED only after FastAPI verifies the webhook. On delivery: the order goes straight to PLACED with payment UNPAID.
6. After acceptance, the faculty member sees a 4-digit delivery OTP and the order's QR.
7. Track the order through Preparing, Ready, and Out for delivery (with the runner's name).

### Delivery process

1. The vendor marks orders READY and groups them by staffroom and slot into one delivery run.
2. The vendor assigns a runner, and the orders become OUT\_FOR\_DELIVERY. The runner's phone shows only their assigned orders, each with a payment badge: **PAID ONLINE: verify OTP only** or **COLLECT ₹X ON DELIVERY**.
3. At the staffroom, the runner asks for the OTP (or scans the faculty member's QR).
4. For a pay-on-delivery order, the runner first collects cash or UPI and records which one. For an online-paid order, the runner takes no money.
5. The runner enters the OTP. The server checks it (maximum 5 attempts) and that payment is PAID or WAIVED, then marks the order DELIVERED.

### Counter fallback when delivery fails

DELIVERY\_FAILED is a temporary state, not a final one.

1. If the faculty member cannot be found after a wait (demo value: 10 minutes), the runner marks DELIVERY\_FAILED with a reason (not in staffroom, wrong location, could not reach).
2. The food returns to the counter. The faculty member is notified that the order is waiting there, with a collection deadline (demo value: 60 minutes, or outlet closing time if sooner).
3. The faculty member (or, if the college allows it, someone they nominate in the app) shows the same QR at the counter. The vendor scans it as a normal pickup.
4. A pay-on-delivery order is paid at the counter at this point; an online-paid order is just handed over. The order becomes COLLECTED.
5. If nobody collects it before the deadline, the order becomes NO\_SHOW. An online-paid order is not refunded automatically; the owner can request a refund, which the admin approves with a reason, when the canteen caused the failure. This policy needs college approval.

The OTP proves the right person received the food, and it protects both the runner and the faculty member in a dispute.

## Vendor workflow

The vendor portal is one live order board built for a busy counter: big buttons, almost no typing, the most urgent slot first, and a payment badge on every order so nobody is asked to pay twice.

### Daily routine

1. Sign in and switch the outlet to Open. Confirm today's sold-out items and slot capacity.
2. The live board has four columns: New, Preparing, Ready, and Out for delivery. Filters: All, Pickup, Delivery, and by payment (Paid online, Due at counter, Due on delivery, Refund issues). Orders are sorted by slot time. Orders still AWAITING\_PAYMENT never appear on the board.
3. For each new order, tap Accept, or Reject with a reason (sold out, too busy, closing). If nobody responds within a set time (demo value: 5 minutes), the order becomes EXPIRED. Rejected or expired online-paid orders are refunded automatically.
4. Tap Start preparing, then Mark ready.
5. Pickup: scan the QR or enter the code, follow the payment badge, hand over.
6. Delivery: group by staffroom, assign a runner; the runner follows the badge and confirms with the OTP.
7. Failed deliveries come back to a "Waiting at counter" list until collected or the deadline passes.
8. At the end of the day, close the outlet and check the payment summary against the cash and UPI actually received.

### Payment badges on every order

| Badge | Meaning | What staff do |
| --- | --- | --- |
| PAID ONLINE | Verified online payment | Hand over after QR or OTP; take no money |
| COLLECT ₹X AT COUNTER | Student chose pay at counter | Take cash or UPI, record which, then hand over |
| COLLECT ₹X ON DELIVERY | Faculty chose pay on delivery | Runner takes cash or UPI, records which, then enters OTP |
| REFUND PENDING / REFUNDED | Money is being returned, or has been | Nothing; shown so staff can answer questions |
| REFUND FAILED | Gateway refund failed | Nothing; the admin is alerted and retries |
| WAIVED | Payment written off with a reason | Hand over |
| SIMULATED | Development or demo payment, no real money | Shown beside the badge until live payments are approved |

### Menu and capacity

- Each item has a name, category, price (₹), veg or non-veg marker, photo, typical prep time, pickup-only flag and an Available toggle.
- A price change applies only to new orders. Each order stores the price and total at creation, so a payment in progress can never be charged a different amount.
- Capacity is a maximum number of orders per slot (demo value: 20). Orders still inside their online payment hold count toward it; full slots disappear from checkout.
- A "Pause new orders" button stops new orders during a rush without closing the outlet.
- MVP analytics show orders today, top 5 items, rejected and no-show counts, average accept and prep times, and the payment summary: online, counter cash, counter UPI, on-delivery cash, on-delivery UPI and refunds.

### Staff roles and permissions

Each outlet has three vendor permission levels. Owners manage their staff; the admin can do the same for any outlet.

| Action | Owner | Counter staff | Runner |
| --- | --- | --- | --- |
| Open or close outlet, pause new orders | Yes | Yes | No |
| Accept or reject new orders | Yes | Yes | No |
| Start preparing, mark ready | Yes | Yes | No |
| Scan pickup QR and hand over | Yes | Yes | No |
| Record counter payment (cash or UPI) | Yes | Yes | No |
| Group deliveries, assign a runner | Yes | Yes | No |
| See delivery runs | All | All | Own assigned orders only |
| Verify OTP, record payment on delivery | Yes | No | Own assigned orders only |
| Mark DELIVERY\_FAILED | Yes | No | Own assigned orders only |
| Cancel an order with a reason | Up to PREPARING | PLACED or ACCEPTED only | No |
| Toggle item availability | Yes | Yes | No |
| Edit menu, prices, photos, slot capacity | Yes | No | No |
| Waive a payment, with a reason | Yes | No | No |
| Request a discretionary refund (admin approves) | Yes | No | No |
| Permitted status corrections (see Order lifecycle) | Yes | No | No |
| Analytics and end-of-day payment summary | Yes | Today's summary only | No |
| Manage staff accounts for the outlet | Yes | No | No |

How the canteen actually splits these jobs needs confirming with the operator.

## Admin workflow

The super admin sets up and oversees the platform, including payments and refunds, but never handles orders day to day. Every admin action is written to the audit log. Every timing and policy below is a stored setting with a demo default (next section); none is hardcoded.

| Area | What the admin does | Notes |
| --- | --- | --- |
| Students | Verify, deactivate, unblock; see no-show counts | Bulk CSV import if the college provides a roll list |
| Faculty | Create or approve, deactivate | Only verified staff can order delivery |
| Vendors | Create vendor accounts, link them to an outlet, set owner, counter or runner permission |  |
| Outlets | Create outlets, set hours, force open or closed | Real outlet names only after approval |
| Staffroom locations | Add, edit, disable locations (block, floor, room) | Only from a list the college provides; demo locations labelled DEMO |
| Delivery settings | On or off, delivery slots, cutoff, minimum order, fee, max orders per run, fallback collection deadline | Fee stays ₹0 during the free pilot |
| Pickup settings | Slot length (demo value: 15 minutes), grace period, no-show limit |  |
| Payment settings | Online payments on or off; payment hold length; payment mode | Mode is SIMULATED; LIVE stays locked until approval is recorded |
| Payments | See every order's payment method, status and attempts; filter mismatches |  |
| Refunds | See automatic refunds; retry failed refunds; approve discretionary refunds (full or partial) requested by owners | Every refund needs a reason and is audit-logged |
| Reconciliation | Review the daily report comparing our records with the gateway's, and outlets' recorded offline payments | Mismatches stay open until resolved with a note |
| Orders | Search all orders, view status and payment history, force-cancel with a reason up to PREPARING (later states only by status correction) | Force-cancel of an online-paid order triggers a refund |
| Status corrections | Authorise corrections, including on final states | See Order lifecycle; never edits history |
| Reports | Daily and weekly orders, payments by method, refunds, no-shows, average wait, top items; CSV export |  |
| Permissions | Add admins with limited scope | MVP has a single super admin role |
| Audit log | Read who changed what, when, and why | Read-only, cannot be edited |

## Configurable settings and demo defaults

Every timing, limit and policy that could reasonably change is a setting stored in Supabase PostgreSQL and changed in the admin dashboard, never a value written into the code. All of them start as **demo defaults**, not permanent business rules. Those marked as needing approval must be confirmed by the college or the vendor before real deployment.

How settings work:

- The server checks every change against its allowed range and refuses anything outside it.
- Every change is audit-logged with the old value, the new value, who changed it and why.
- A change applies to new orders only. An existing order keeps the values it was created with (for example, its payment hold expiry time).
- Each setting shows a **DEMO DEFAULT** badge until the admin records an approval (who approved it, when, and a reference). Recording that approval removes the badge.

### Timings

| Setting | Demo default | Changed by | Allowed range | Approval before real deployment |
| --- | --- | --- | --- | --- |
| Online payment hold | 10 minutes | Admin | 5 to 15 minutes, never past the slot cutoff | Vendor |
| Failed-delivery collection deadline | 60 minutes, or outlet closing if sooner | Admin | 15 to 120 minutes | College and vendor |
| Vendor response timeout | 5 minutes | Admin | 2 to 15 minutes | Vendor |
| Pickup grace period | 15 minutes | Admin | 5 to 30 minutes | College and vendor |
| Pickup slot length | 15 minutes | Admin | 10 to 30 minutes | College (break times) |
| Delivery order cutoff | 30 minutes before slot start | Admin | 15 to 60 minutes | Vendor |
| Runner wait before DELIVERY\_FAILED | 10 minutes | Admin | 5 to 15 minutes | Vendor |

### Limits

| Setting | Demo default | Changed by | Allowed range | Approval before real deployment |
| --- | --- | --- | --- | --- |
| Orders per slot | 20 | Owner (own outlet) or admin | 1 to 100 | Vendor |
| Maximum quantity per item | 5 | Admin | 1 to 20 | Vendor |
| Delivery OTP attempts | 5 | Admin | 3 to 10 | Not needed (security setting) |
| Delivery fee | ₹0 | Admin | ₹0 during the free pilot | College |

### Policies (the seven review decisions, plus payment mode)

| Setting | Demo default | Changed by | Allowed options | Approval before real deployment |
| --- | --- | --- | --- | --- |
| Payment confirmed after the hold ended | Automatic full refund | Admin | Automatic full refund (only option in MVP) | Vendor |
| Refund for an online-paid no-show | No automatic refund; discretionary refund by admin | Admin | None, partial or full | College and vendor |
| Customer cancellation window | PLACED and ACCEPTED | Admin | PLACED only, or PLACED and ACCEPTED; never PREPARING or later | College and vendor |
| Counter staff cancellation | PLACED and ACCEPTED, with a reason | Owner (own outlet) or admin | Off, or PLACED and ACCEPTED | Vendor |
| Proxy collection of a failed delivery | Off | Admin | Off or on | College |
| No-show review threshold | 3 no-shows in 30 days, then admin review | Admin | Off, or 1 to 10 in 7 to 90 days | College |
| Online payments | On, SIMULATED mode | Admin | Off; on in SIMULATED mode; LIVE stays locked until the approval is recorded | College and vendor |

The payment hold and the failed-delivery collection deadline are settings like every other row here, and nothing in the code assumes 10 or 60 minutes.

## Order lifecycle

An order only moves forward and ends in exactly one of seven final states. Only COLLECTED and DELIVERED hand food over. DELIVERY\_FAILED is temporary: the order falls back to counter collection.

*Diagram: Food is handed over only at COLLECTED or DELIVERED (order lifecycle · 14 states, 7 final, 2 that hand food over)*

Online orders start at AWAITING\_PAYMENT, offline orders at PLACED; failed deliveries fall back to the counter\
AWAITING\_PAYMENT\
PLACED\
ACCEPTED\
PREPARING\
READY\
Closed, no food · PAYMENT\_EXPIRED: hold ended · REJECTED: vendor said no · EXPIRED: no vendor reply · CANCELLED: see the rules · Paid online: automatic · full refund · Never paid: nothing charged\
COLLECTED\
NO\_SHOW\
OUT\_FOR\_DELIVERY\
DELIVERY\_FAILED\
DELIVERED\
payment verified\
vendor accepts\
cooking starts\
food ready\
hold ends\
cancel\
with reason\
QR + paid\
grace period ends\
runner leaves\
OTP + paid\
not found\
counter fallback\
deadline passes

Online orders start at AWAITING\_PAYMENT and reach the vendor only after a verified payment; offline orders start at PLACED. Every transition writes a status-history row with time, actor and reason. Payment status lives separately (next section), and the server refuses COLLECTED or DELIVERED unless payment is PAID or WAIVED.

Final states: COLLECTED, DELIVERED, NO\_SHOW, REJECTED, EXPIRED, CANCELLED, PAYMENT\_EXPIRED.

| From | To | Triggered by | Condition |
| --- | --- | --- | --- |
| (new) | AWAITING\_PAYMENT | Student or faculty | Pay online chosen; cart valid; slot place held |
| (new) | PLACED | Student or faculty | Pay at counter or on delivery chosen; cart valid; slot has capacity |
| AWAITING\_PAYMENT | PLACED | System | Payment verified by webhook or server-side gateway check |
| AWAITING\_PAYMENT | PAYMENT\_EXPIRED | System | Payment hold ended (admin setting; demo default 10 minutes) with no verified payment; slot place released |
| AWAITING\_PAYMENT | CANCELLED | Student or faculty (own order), or admin | Before a verified payment; any late charge is refunded in full |
| PLACED | ACCEPTED | Owner or counter staff |  |
| PLACED | REJECTED | Owner or counter staff | Reason required; online-paid refunded in full |
| PLACED | EXPIRED | System | No vendor reply within the vendor response timeout (admin setting; demo default 5 minutes); online-paid refunded in full |
| PLACED or ACCEPTED | CANCELLED | Student or faculty (own order only) | Inside the customer cancellation window (admin setting; demo default PLACED and ACCEPTED); online-paid refunded in full |
| PLACED or ACCEPTED | CANCELLED | Owner or counter staff | Reason required; online-paid refunded in full |
| PREPARING | CANCELLED | Owner only | Reason required; flagged for review; online-paid refunded in full |
| PLACED, ACCEPTED or PREPARING | CANCELLED | Admin | Reason required; online-paid refunded in full |
| ACCEPTED | PREPARING | Owner or counter staff |  |
| PREPARING | READY | Owner or counter staff |  |
| READY or DELIVERY\_FAILED | COLLECTED | Owner or counter staff | Valid QR or code; payment PAID or WAIVED |
| READY | NO\_SHOW | System | Pickup order; pickup grace period after the slot ended (admin setting; demo default 15 minutes) |
| READY | OUT\_FOR\_DELIVERY | Owner or counter staff | Delivery order; runner assigned |
| OUT\_FOR\_DELIVERY | DELIVERED | Assigned runner or owner | Correct OTP; payment PAID or WAIVED |
| OUT\_FOR\_DELIVERY | DELIVERY\_FAILED | Assigned runner or owner | After the runner wait (admin setting; demo default 10 minutes); reason required; food returns to the counter |
| DELIVERY\_FAILED | NO\_SHOW | System | Failed-delivery collection deadline passed (admin setting; demo default 60 minutes) |

Customers can never cancel from PREPARING onward; the cancellation window can be narrowed to PLACED only but never extended. From READY onward nobody cancels: orders move only by the transitions above or by an authorised status correction. Runners never cancel.

### Status corrections

Normal actions can never change a final state. A mistake is fixed through a separate **status correction**, and corrections never edit or delete history.

- Every correction needs a reason, is allowed only for the cases below, adds a CORRECTION row to the status history, and writes an audit-log entry with who, when and why.
- A correction never moves money. If money must be returned, it goes through the refund process.
- Counter staff and runners cannot make corrections.

| Correction | Who may do it | When |
| --- | --- | --- |
| READY back to PREPARING (marked ready by mistake) | Owner | Before handover |
| DELIVERY\_FAILED back to OUT\_FOR\_DELIVERY (runner tries again) | Owner | Before the fallback deadline |
| NO\_SHOW to COLLECTED (customer arrived late and was served) | Owner or admin | Same day; payment must be PAID or WAIVED |
| Any other change to a final state (for example, wrong order marked COLLECTED) | Admin only (owner can request it) | Any time, with a reason |

## Payment lifecycle

Students and faculty can pay online in advance (preferred) or offline at handover. Payment status is stored separately from order status. Online payments are SIMULATED until the college and the vendor approve a real gateway.

### Three ways to pay

| Method | Who | When money moves | Who confirms PAID | At handover |
| --- | --- | --- | --- | --- |
| Online (UPI or gateway) | Students and faculty; preferred | Before the vendor sees the order | FastAPI, from a verified webhook or a server-side status check with the gateway | No payment step: QR for students, OTP for faculty |
| Pay at counter | Students | At pickup | Owner or counter staff records cash or UPI | Collect, record which, hand over |
| Pay on delivery | Faculty | At the staffroom | Assigned runner records cash or UPI | Collect, record which, enter OTP |

Offline cash or UPI goes straight from the customer to the canteen. SreyasEats only records that it happened; it never holds or moves that money.

### Final payment workflow: students

1. At checkout, choose **Pay online** (shown first) or **Pay at counter**.
2. Pay online: the order is created as AWAITING\_PAYMENT and one slot place is held (demo value: 10 minutes). The student pays on the gateway page (SIMULATED in development).
3. FastAPI verifies the webhook. Payment becomes PAID and the order becomes PLACED and reaches the vendor.
4. If the payment fails, the student retries on the same order inside the hold. If the hold ends first, the order becomes PAYMENT\_EXPIRED, the slot place is released and nothing is charged.
5. After acceptance the student gets the QR. At pickup the vendor sees PAID ONLINE, scans and hands over; no second payment.
6. Pay at counter: the order is PLACED with payment UNPAID. At pickup the vendor sees COLLECT ₹X AT COUNTER, takes cash or UPI, records it (PAID), and hands over.

### Final payment workflow: faculty

1. At checkout, choose **Pay online** (shown first) or **Pay on delivery**.
2. Pay online: the same hold, verification and retry rules as students.
3. At the staffroom the runner sees PAID ONLINE: VERIFY OTP ONLY, takes no money, and enters the OTP.
4. Pay on delivery: the runner sees COLLECT ₹X ON DELIVERY, takes cash or UPI, records it (PAID), then enters the OTP.
5. If delivery fails, the order waits at the counter. Online-paid: hand over after QR. Pay on delivery: paid at the counter at collection.

*Diagram: Online and offline payments share one payment status, separate from the order (payment lifecycle · online and offline lanes, 11 statuses)*

Each online attempt is also stored on its own; only a verified webhook or server check sets PAID\
Online payment (preferred) · SIMULATED until live payments are approved\
Offline payment: cash or UPI at the counter or on delivery\
PENDING · paying in the app\
PAID · webhook verified\
REFUND\_PENDING · refund requested\
REFUNDED · gateway confirmed\
FAILED · retry within hold\
PARTIALLY\_REFUNDED · admin, with reason\
REFUND\_FAILED · admin retries\
EXPIRED · hold ended, no charge\
UNPAID · due at handover\
PAID · cash or UPI recorded\
WAIVED · owner or admin, reason\
NOT\_DUE · order closed, no food\
fails\
retry\
admin only\
fails\
retry\
hold ends

Online payments move along the upper lane, offline ones along the lower lane. Every online attempt is also stored on its own, which is what reconciliation checks.

### Payment statuses

| Status | Applies to | Meaning |
| --- | --- | --- |
| PENDING | Online | An attempt is in progress inside the hold |
| FAILED | Online | The latest attempt failed; retry allowed while the hold lasts |
| EXPIRED | Online | The hold ended without a verified payment; nothing charged |
| PAID | Both | Verified online payment, or offline payment recorded at handover; the method (online, counter cash, counter UPI, delivery cash, delivery UPI) is stored with it |
| UNPAID | Offline | Payment due at the counter or on delivery |
| REFUND\_PENDING | Online | Refund requested from the gateway |
| REFUNDED | Online | Gateway confirmed the refund through a verified webhook |
| PARTIALLY\_REFUNDED | Online | Admin returned part of the payment, with a reason |
| REFUND\_FAILED | Online | The gateway refund failed; the admin is alerted and retries |
| WAIVED | Offline | Written off by the owner or admin, with a reason |
| NOT\_DUE | Offline | The order closed without food, so nothing is owed |

If an offline-paid customer must get money back (wrong item served), the canteen returns it directly and the owner records it with a reason; the admin sees it in the payment report.

### Online payment rules

- **Simulated first.** In development and demos, a payment simulator built into our FastAPI backend imitates a gateway. It creates payments, shows a page labelled SIMULATED with Success, Failure and Delay buttons, sends signed webhooks and processes refunds. No real money moves. A real gateway plugs into the same webhook design only after approval.
- **Verification.** FastAPI checks the webhook signature, that the amount and currency match the order's stored total, and that the attempt belongs to that order. The browser's return page only says "Confirming payment" and never sets PAID.
- **Late or missing webhooks.** If no webhook arrives, the server asks the gateway for the payment's status directly, before the hold ends and once more afterwards.
- **Never charge twice.** Each order has at most one active attempt, and the Pay button is disabled while it is pending. Each attempt carries an idempotency key, and each gateway event is processed only once. If a second successful charge for the same order still happens, it is refunded automatically and flagged for the admin.
- **Slot capacity while paying.** An online order holds one place in its slot for the hold period (demo value: 10 minutes, never past the slot's cutoff). Capacity counts orders that are PLACED or later plus unexpired holds. A hold is released immediately on PAYMENT\_EXPIRED or cancellation. A job that runs every minute, plus an expiry check on every capacity count, means a stale hold can never block a slot.
- **Payment succeeds but the order cannot go ahead.** The order exists before the payment, so every payment belongs to an order:
  - Verified while the hold is active: the order becomes PLACED.
  - Verified after the hold ended (late webhook): the order stays PAYMENT\_EXPIRED and the payment is refunded in full automatically. The customer is told and can order again.
  - Verified, but then the vendor rejects it, does not respond, or the outlet closes: full automatic refund.
  - The server fails while processing the webhook: the database change rolls back, the gateway resends the webhook, and processing is idempotent. Reconciliation catches anything left over.
- **Refunds.** When an online-paid order is rejected, expires, is cancelled by the vendor or admin, or is cancelled by the customer before PREPARING, a full refund starts automatically (REFUND\_PENDING). It becomes REFUNDED only when the gateway confirms it through a verified webhook. A failure becomes REFUND\_FAILED, alerts the admin, and is retried. Partial refunds are admin-only and need a reason. The total refunded can never exceed the amount paid. During development all refunds are SIMULATED.
- **Reconciliation.** A daily job (also runnable on demand) compares every online attempt and refund with the gateway's records (the simulator's in development). It lists anything paid at the gateway but not PAID here, PAID here but not at the gateway, amount mismatches, duplicate charges and stuck refunds. Each outlet's recorded offline payments are compared with the owner's end-of-day count. Mismatches stay on the admin's list until resolved with a note.
- **Money values.** All amounts are stored as whole paise (₹12.50 becomes 1250), and the server computes every total from database prices.
- **Gateway outage.** If the gateway is down, the online option is hidden for new orders and offline payment remains available.

Before any real gateway is chosen, we check its current fees, test-mode access, merchant verification (KYC) requirements and settlement timing, and agree whose merchant account receives the money. Until then we use only free test or simulated payments.

## Cancellation and refund rules

Customers can cancel their own order only while it is PLACED or ACCEPTED. From PREPARING, only the owner or the admin can cancel, with a reason. From READY onward nobody cancels; only authorised status corrections apply. Every cancellation of an online-paid order refunds it in full automatically.

| Order state | Student or faculty (own order) | Owner | Counter staff | Runner | Admin | Online-paid result | Offline result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AWAITING\_PAYMENT | Can cancel (abandon checkout) | Not visible | Not visible | Not visible | Can cancel, with a reason | Hold released; any late charge refunded in full | Not applicable |
| PLACED | Can cancel | Can reject or cancel, with a reason | Can reject or cancel, with a reason | No | Can cancel, with a reason | Full automatic refund | NOT\_DUE |
| ACCEPTED | Can cancel (inside the cancellation window) | Can cancel, with a reason | Can cancel, with a reason | No | Can cancel, with a reason | Full automatic refund | NOT\_DUE |
| PREPARING | Cannot cancel; contact the counter | Can cancel, with a reason; flagged | Cannot cancel | No | Can cancel, with a reason; flagged | Full automatic refund | NOT\_DUE |
| READY | Cannot cancel | Cannot cancel; correction READY to PREPARING only | Cannot cancel | No | Status correction only | No automatic refund | Not applicable |
| OUT\_FOR\_DELIVERY | Cannot cancel | Cannot cancel; can mark DELIVERY\_FAILED | Cannot cancel | Can mark own assigned order DELIVERY\_FAILED | Status correction only | No automatic refund | Still due on delivery |
| DELIVERY\_FAILED | Cannot cancel | Cannot cancel; correction back to OUT\_FOR\_DELIVERY only | Cannot cancel; hands over at the counter | No | Status correction only | No automatic refund; owner can request a discretionary refund | Paid at the counter if collected |
| Final states | No changes | Correction NO\_SHOW to COLLECTED only | No changes | No changes | Any correction, with a reason; discretionary refunds | Discretionary refund only (admin approves) | Owner records any cash or UPI returned |

**No-show policy (needs college approval).** A no-show costs the vendor real food, whatever the payment method. Proposed: count no-shows per account; after 3 in 30 days (demo values), the account needs admin review before ordering again. An online-paid no-show is not refunded automatically. No fines.

**Refund rules in one place.**

- Automatic full refund: vendor rejects, vendor does not respond (EXPIRED), vendor or admin cancels, customer cancels before PREPARING, a payment arrives after the hold ended, or a duplicate charge.
- No automatic refund: NO\_SHOW (including an uncollected failed delivery), and orders that were COLLECTED or DELIVERED.
- Discretionary refunds (wrong item, canteen-caused delivery failure): the owner requests, the admin approves and chooses full or partial, with a reason.
- Every refund is tracked to REFUNDED or REFUND\_FAILED and appears in reconciliation. During development every refund is SIMULATED.

## MVP feature list

The MVP proves that one outlet can get through a real lunch rush end to end, for pickup and staffroom delivery, with both online (SIMULATED) and offline payment. The database is still designed so more outlets can be added later.

| Feature | Scope | Built in phase |
| --- | --- | --- |
| Student sign-up, sign-in, profile | MVP | 3, 7 |
| Menu browse, search, filters | MVP | 3 |
| Cart (one outlet) and server-computed totals | MVP | 3, 7 |
| Pickup slots with capacity, including holds during online payment | MVP | 3, 8 |
| Order tracking with payment and refund status (refresh every \~10 s) | MVP | 3, 8 |
| QR token and 4-digit pickup code | MVP | 8 |
| Order history and reorder | MVP | 3 |
| Faculty sign-in, staffroom and delivery slot | MVP | 4, 8 |
| Delivery OTP confirmation | MVP | 8 |
| Counter fallback collection for failed deliveries | MVP | 5, 8 |
| Payment method choice: online (preferred) or offline | MVP | 3, 4, 8 |
| Payment simulator: SIMULATED gateway page, signed webhooks, refunds | MVP | 8 |
| Webhook verification, idempotency, duplicate-charge protection | MVP | 8, 9 |
| Automatic refunds and refund tracking | MVP | 8 |
| Pay at counter and pay on delivery, recorded by vendor staff | MVP | 8 |
| Daily payment reconciliation report | MVP | 6, 8 |
| Vendor order board with payment badges and filters | MVP | 5 |
| Vendor staff permissions (owner, counter, runner) | MVP | 5, 9 |
| Menu, price and availability management, photo upload | MVP | 5, 7 |
| Slot capacity and pause button | MVP | 5 |
| Vendor analytics and end-of-day payment summary | MVP (basic) | 5 |
| Admin: users, vendors, outlets, locations, settings | MVP | 6 |
| Admin payments, refunds and status corrections | MVP | 6, 8 |
| Basic reports and CSV export | MVP | 6 |
| Audit log | MVP | 6, 9 |
| Real payment gateway in LIVE mode | Later, only after college and vendor approval | 8+ |
| SMS, email or push notifications | Later (in-app alerts only in MVP) | After MVP |
| Instant realtime updates | Later | After MVP |
| Ratings and reviews | Later | After MVP |
| Coupons, loyalty, multi-outlet carts | Later | After MVP |
| Installable app (PWA) | Later | After MVP |

**Scope of real money during the pilot.** Offline cash or UPI payments are in scope: they pass directly from the customer to the canteen, as they do today, and SreyasEats only records them. Processing real money through SreyasEats (a live online gateway) is out of scope until written approval from the college and the vendor; until then, online payments are SIMULATED.

Also out of scope: delivery to classrooms or hostels, and outside restaurants.

## Edge cases

Each case below has a planned behaviour now, so none of them becomes a surprise bug in the middle of a demo.

### Ordering and handover

| Situation | What SreyasEats does |
| --- | --- |
| Item sells out while it is in someone's cart | Checkout re-checks availability, removes the item and explains why |
| Item sells out after the order was accepted or paid | Owner or counter staff cancel with reason "sold out" (owner only once PREPARING); an online-paid order is refunded in full automatically; the customer can reorder |
| Price changes while the item is in a cart or during payment | Checkout shows the new price before payment; once the order exists, its stored total never changes |
| Two users grab the last place in a slot at the same moment | A database transaction with a row lock lets one through; the other sees "Slot full, pick another" |
| Customer double-taps Place order | An idempotency key makes sure only one order is created |
| Phone battery dies at the counter | Vendor finds the order by order number and checks the name |
| Camera cannot scan the QR | Vendor types the 4-digit pickup code |
| QR screenshot shared with a friend | Token works once; vendor sees the owner's name before handing over |
| Vendor does not respond to a new order | Order becomes EXPIRED after the timeout; customer is told; online-paid refunded in full |
| Outlet closes early or loses power | Owner pauses ordering and bulk-cancels open orders with one reason; online-paid orders are refunded; everyone affected is told |
| Wrong delivery OTP entered repeatedly | Locks after 5 attempts; owner or admin can issue a new OTP |
| Faculty member not in the staffroom | DELIVERY\_FAILED; food returns to the counter for fallback collection |
| Failed delivery never collected | NO\_SHOW at the fallback deadline; no automatic refund |
| Customer picks a slot that is closing | Server re-checks the time on submit (server clock, not phone clock) and rejects late orders |
| Ordering while the outlet is closed | Menu stays visible; ordering is disabled and opening hours are shown |
| User deactivated with an active order | The active order completes; new orders are blocked |
| Staffroom disabled with orders pending | Existing orders keep the location; new orders cannot choose it |
| Same roll number registered twice | Database unique constraint rejects the second account |
| Staff taps Ready by mistake | Owner corrects READY back to PREPARING before handover; logged with a reason |
| Wrong order marked COLLECTED | Admin-only status correction with a reason; history is kept |
| Very large orders | Limits per item and per order (demo values) |
| Time zones | Stored in UTC, shown in IST |

### Payments

| Situation | What SreyasEats does |
| --- | --- |
| Customer closes the app during online payment | The webhook still reaches the server; when the app reopens it shows the real status from the server |
| Browser shows success but no webhook has arrived | Order shows "Confirming payment"; the server checks the gateway directly; PAID only after verification |
| Webhook arrives with a bad signature | Rejected and logged; nothing changes |
| Webhook amount does not match the order total | Not marked PAID; flagged for the admin |
| Same webhook delivered twice | Processed once (gateway event ID stored); the second is ignored |
| Customer taps Pay twice or opens two tabs | One active attempt per order; the second tap reuses it |
| Two successful charges for one order | The second is refunded automatically and flagged in reconciliation |
| Payment fails | Payment FAILED; customer retries on the same order inside the hold |
| Hold ends with no verified payment | PAYMENT\_EXPIRED; slot place released; nothing charged |
| Payment confirmed after the hold ended | Order stays PAYMENT\_EXPIRED; full automatic refund; customer can reorder |
| Server crashes while processing a webhook | Change rolls back; the gateway resends; reconciliation catches leftovers |
| Gateway (or simulator) is down | Online option hidden for new orders; offline payment still works |
| Refund fails at the gateway | REFUND\_FAILED; admin alerted; retried |
| Customer pays at the counter for an order already PAID ONLINE | Impossible by design: the badge says PAID ONLINE and there is no payment step |
| Staff record the wrong offline method (cash instead of UPI) | Owner corrects it the same day with a reason; logged |
| End-of-day cash does not match recorded payments | Shown in the payment summary and reconciliation for the owner and admin |
| Someone tries to switch to LIVE payments before approval | Blocked: LIVE mode stays locked until the admin records the approval |

## Assumptions requiring college approval

None of these is treated as true yet. Until each one is confirmed, the app uses data clearly labelled DEMO and payments labelled SIMULATED.

| # | Needs approval | Why it matters | Until approved |
| --- | --- | --- | --- |
| 1 | College allows a pilot and names an admin contact | Nothing goes live without it | Build and demo locally only |
| 2 | Which canteen operator(s) and outlets take part | Outlets, vendor accounts | One outlet named "DEMO Canteen" |
| 3 | Real menu, prices and opening hours | Menu data | Clearly fake items and prices, labelled DEMO |
| 4 | How students and faculty are verified (college email domain, roll list, or admin approval) | Sign-up design | Admin approval of every account |
| 5 | List of approved staffroom locations | Delivery destinations | "DEMO Staffroom A" and "DEMO Staffroom B" |
| 6 | Staffroom delivery is allowed, who delivers, during which hours | Whole faculty flow | Delivery switched off by default; on for demos |
| 7 | Break times, to define pickup slots | Slot design | 15-minute slots, demo hours |
| 8 | Offline cash or UPI at the counter and on delivery is acceptable | Offline payment design | Offline payment recorded only; no money through the app |
| 9 | Live online payments: which gateway, whose merchant account receives the money (vendor or college), merchant verification, fees and settlement | Real money handling | Payment simulator only; LIVE mode locked |
| 10 | Refund policy, including no refund for online-paid no-shows | Fairness, disputes | Rules as written here, shown to users as DEMO policy |
| 11 | No-show policy and the failed-delivery collection deadline | Fairness to vendors and faculty | Counted and shown to admin; no penalties; 60-minute demo deadline |
| 12 | Whether someone else may collect a failed delivery for a faculty member | Fallback workflow | Only the faculty member's own QR |
| 13 | What student and payment data may be stored, for how long, plus a privacy notice | Legal and trust | Minimal fields; no card or UPI credentials; privacy notice drafted in Phase 10 |
| 14 | Use of the Sreyas name, logo and colours | Branding | Brand-inspired palette; no official logo without permission |
| 15 | Hosting on a free subdomain | Deployment | Free hosting subdomain for the demo |
| 16 | Food photos | Menu cards | Photos taken with the vendor's permission, or labelled stock photos |
| 17 | How the canteen splits owner, counter and runner jobs | Staff permissions | Permissions table as written |

### Technical decisions for Phase 1

- **Authentication:** Supabase Auth (free tier, handles password hashing and email verification) with FastAPI verifying its tokens, versus our own login in FastAPI. My recommendation is Supabase Auth; we compare both in Phase 1.
- **Payment simulator:** built inside our FastAPI backend, storing its records in the same Supabase PostgreSQL database, so no extra service or cost is needed.
- **Background jobs:** hold expiry, vendor-response timeouts, no-show and fallback deadlines, and the daily reconciliation need a scheduler; Phase 1 picks a free option.
- **Live updates:** polling every \~10 seconds in the MVP; true realtime later.
- **Outlets:** the pilot runs one outlet, but the schema supports many from day one.

## Practice exercise and interview questions

### Exercise (about 60 minutes)

- [ ] Write three user stories, each with two acceptance criteria, for the vendor's "Mark ready" button.
- [ ] Trace one faculty order that ends in DELIVERY\_FAILED and is then collected at the counter: list every order state and payment state it passes through, and who triggers each change. Do it twice, once paid online and once paid on delivery.
- [ ] Trace an online-paid student order that the vendor rejects: which order states, payment states and refund steps happen, and what does the student see at each step?
- [ ] If you are allowed to, time the canteen queue on two different days (arrival to food in hand). This becomes the baseline for the pitch.

### Interview questions

Try answering each one aloud before opening it.

- 1\. What is the difference between functional and non-functional requirements?

  Functional = what the system does (FR-S-10: show a QR pickup token). Non-functional = how well it does it (menu loads in under 2 seconds, payments verified on the server).
- 2\. Why model an order as a state machine instead of flags like is\_ready and is\_paid?

  Flags allow impossible combinations (ready and cancelled at once). A state machine allows only one state and only valid transitions, which makes bugs and disputes far easier to reason about.
- 3\. Why keep payment status separate from order status?

  They change for different reasons and at different times. An order can be cancelled while its refund is still pending, or delivered while payment on delivery is being recorded; one field cannot express both facts.
- 4\. How do you stop two users booking the last place in a slot?

  Check and reserve capacity inside one database transaction that locks the slot row (SELECT ... FOR UPDATE), or use a constraint, so the second request sees the updated count. Unexpired payment holds count toward capacity.
- 5\. Why must the server recompute the order total?

  Anything sent from the browser can be edited by the user. The server reads prices from the database, so a tampered request cannot change the price.
- 6\. What is idempotency, and where does SreyasEats need it?

  Repeating the same request has the same effect as sending it once. Place order, payment attempts, webhooks and refunds need it, so a double-tap or a retry never creates a duplicate order or charge.
- 7\. Why does the QR hold a random token rather than the order ID?

  Order IDs are often sequential and guessable. A long random token cannot be guessed, reveals nothing, and can be invalidated after one use.
- 8\. How do you decide what goes into an MVP?

  Keep only what is needed to test the core promise with real users (order, pay, prepare, hand over); delay anything that is nice but does not change whether the pilot succeeds.
- 9\. Why not mark an order PAID when the browser shows the payment success page?

  The browser is controlled by the user and can be faked or interrupted. Only a signed server-to-server webhook, or the server asking the gateway directly, proves money actually moved.
- 10\. What is payment reconciliation and why is it needed?

  Comparing our payment records with the gateway's (and with the cash actually counted). Webhooks can be lost and servers can crash, so a regular comparison catches money that was charged but not recorded, or recorded but not charged.
- 11\. Why create the order before taking the online payment?

  So every payment always belongs to an existing order. If anything fails afterwards, we know exactly which order to refund, and the slot can be held while the customer pays.

## Change log

Revision 2 adds online and offline payments for both customer roles and fixes all eight review findings. Nothing from revision 1 was removed; the four roles and the product vision are unchanged.

### Payment decision

| Change | Where |
| --- | --- |
| Students choose Pay online (preferred) or Pay at counter; online-paid orders are collected with the QR only | Requirements, Student workflow, Payment lifecycle |
| Faculty choose Pay online (preferred) or Pay on delivery; online-paid deliveries need only the OTP | Requirements, Faculty workflow, Payment lifecycle |
| Online payments are SIMULATED by a FastAPI payment simulator; LIVE stays locked until approval | Payment lifecycle, Admin, MVP, Assumptions |
| PAID only from a verified webhook or server-side gateway check; never from the browser | Payment lifecycle, Requirements, Edge cases |
| Failed payments, retries, duplicate attempts, duplicate charges, refunds and reconciliation defined | Payment lifecycle, Cancellation, Edge cases |
| New order states AWAITING\_PAYMENT and PAYMENT\_EXPIRED; new payment statuses for online flows | Order lifecycle, Payment lifecycle |
| Payment badges and payment filters on the vendor board; end-of-day payment summary | Vendor workflow |
| Admin payment settings, refunds, reconciliation | Admin workflow |
| Payment concepts and three new interview questions | Phase 0 in one minute, Practice |

### Review findings fixed

| # | Finding | Fix | Where |
| --- | --- | --- | --- |
| 1 | DELIVERY\_FAILED was final but food could be collected later | DELIVERY\_FAILED is now temporary: counter fallback collection, then COLLECTED or NO\_SHOW at the deadline | Faculty workflow, Order lifecycle |
| 2 | Online payment succeeds but order placement or acceptance fails | The order exists before payment; every failure after payment ends in an automatic full refund | Payment lifecycle, Edge cases |
| 3 | Refunds when the vendor cancels an online-paid order | Full automatic refund, tracked to REFUNDED or REFUND\_FAILED | Payment lifecycle, Cancellation |
| 4 | Status corrections conflicted with immutable final states | Separate authorised status corrections, limited list, never edit history, audit-logged | Order lifecycle, Vendor permissions |
| 5 | Slot capacity during pending payment | Slot place held for the hold period, released on expiry or cancellation by a job plus an expiry check | Payment lifecycle |
| 6 | Online, counter and on-delivery payments were not clearly separated | "Three ways to pay" table and payment badges | Payment lifecycle, Vendor workflow |
| 7 | Staff permissions were vague | Permissions table for owner, counter staff and runner | Vendor workflow |
| 8 | Cash or UPI accepted but "real money out of scope" | Offline payments are in scope and only recorded; only processing real money through the app is out of scope until approval | MVP feature list |

### Revision 3 changes

| Change | Where |
| --- | --- |
| Customers can no longer cancel once an order is PREPARING; customer, owner, counter staff and admin cancellations are separate rows | Order lifecycle (transition table) |
| Cancellation table rebuilt with one column per actor: customer, owner, counter staff, runner, admin | Cancellation and refund rules |
| The seven review decisions are now configurable demo defaults, each marked with the approval it needs before real deployment | Configurable settings and demo defaults (new section) |
| Payment hold, failed-delivery deadline and every other timing are admin settings with allowed ranges; nothing is hardcoded | Configurable settings, Non-functional requirements, Admin workflow |
| Discretionary refunds: owner requests, admin approves (full or partial), worded the same everywhere | Faculty workflow, Vendor permissions, Admin workflow |
| Admin force-cancel limited to PREPARING; later states only by status correction | Admin workflow, Order lifecycle |
| Sold-out cancellation after PREPARING is owner-only | Edge cases |

### Final consistency check

Checked against each other: order lifecycle, payment lifecycle, cancellation rules, vendor permissions, refund rules, edge cases and settings.

| Check | Result |
| --- | --- |
| Who can cancel in each state matches across the transition table, cancellation table and permissions table | Consistent after revision 3 fixes |
| Customers cannot cancel from PREPARING onward anywhere in the document | Consistent |
| Accept, reject, prepare, ready, hand over and assign runner: owner and counter staff only | Consistent |
| OTP, DELIVERED and DELIVERY\_FAILED: assigned runner or owner only | Consistent |
| Status corrections: owner for three listed cases, admin for anything else; never by counter staff or runners | Consistent |
| COLLECTED and DELIVERED require payment PAID or WAIVED | Consistent in order lifecycle, payment lifecycle, workflows |
| Every cancellation of an online-paid order before READY gives a full automatic refund | Consistent in payment rules, cancellation, edge cases |
| No automatic refund for NO\_SHOW or uncollected failed delivery; discretionary refund needs admin approval | Consistent after revision 3 wording fix |
| Partial refunds are admin-only; waivers are owner or admin with a reason | Consistent |
| Online orders invisible to the vendor until PLACED; holds count toward slot capacity | Consistent |
| Every timing quoted in the document is labelled as an admin setting or demo default | Consistent |

### Remaining approvals

No open design decisions remain for Phase 0. The seven review decisions now live as demo defaults in the settings section; the college and vendor confirm them, together with the 17 assumptions above, before real deployment.

## Phase 0 completion report

Phase 0 revision 3 is complete and waiting for your approval. No code, folders or database tables exist yet, as planned.

| Deliverable | Status |
| --- | --- |
| Product requirements (functional and non-functional) | Revised |
| Student workflow and pickup process | Revised (online and counter payment) |
| Faculty workflow and staffroom delivery process | Revised (online and on-delivery payment, counter fallback) |
| Vendor workflow | Revised (payment badges, staff permissions) |
| Admin workflow | Revised (payments, refunds, reconciliation, corrections) |
| Order lifecycle (diagram, transitions, corrections) | Revised (14 states, 7 final) |
| Payment lifecycle (diagram, statuses, rules) | Rewritten |
| Cancellation and refund rules | Revised |
| MVP feature list | Revised (31 features) |
| Edge cases | Revised (22 ordering cases, 17 payment cases) |
| Assumptions requiring college approval | Revised (17 items) |
| Exercise and interview questions | Revised (4 exercise tasks, 11 questions) |
| Configurable settings and demo defaults | New (18 settings with allowed ranges and approval owners) |

### Development progress summary

| Phase | Status |
| --- | --- |
| 0 Requirements and workflows | Revision 3 drafted, awaiting approval |
| 1 Architecture, database, API, folders | Not started |
| 2 to 10 | Not started |

### Next: Phase 1

After approval, Phase 1 turns this document into the system architecture, the Supabase PostgreSQL schema, the FastAPI endpoint list (including the payment simulator and webhook endpoints), and the project folder structure.
