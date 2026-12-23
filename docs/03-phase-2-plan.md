# SreyasEats — Phase 2 Plan: Design System & Frontend Setup

Dec 15, 2026 B. Rohan

SreyasEats is one responsive **web application** that runs in the browser on phones, tablets, laptops and desktops. No native Android or iOS app, React Native, Flutter or Android Studio. This plan follows the approved Phase 0 (Revision 3) and Phase 1 documents. Implementation starts only after you confirm it.

## What Phase 2 builds

Phase 2 creates the frontend project and the SreyasEats design system: the colours, type, spacing, components and four responsive portal layouts that every later screen reuses. It ends with a running app on your laptop that you can open on a laptop browser and on your phone over Wi-Fi, showing a styled demo screen for each portal.

### In scope

- The `frontend/` project in `C:\dev\SreyasEats`, using Vite, React, TypeScript and Tailwind CSS, with Git and a first commit to GitHub.
- Design tokens: Sreyas-inspired colours, typography, spacing, radius, shadows, glass and soft-depth surfaces, motion timings.
- Core components: buttons, inputs, cards (including the food card), badges (DEMO, SIMULATED, payment and order status), modal, bottom sheet, toast, skeleton loader, empty state.
- Responsive layouts for the four portals inside **one** web app: student and faculty (mobile-first with a bottom navigation bar), vendor (tablet and laptop board), admin (desktop dashboard with sidebar).
- Routing skeleton with role-based route groups: `/student`, `/faculty`, `/vendor`, `/admin`, `/sim`, plus the four login pages (UI only).
- A `/design` gallery page showing every component in every state, used to review the design and later as living documentation.
- Accessibility basics from Phase 0: WCAG AA contrast, 44 px tap targets, visible focus rings, reduced-motion support.

### Not in Phase 2

| Item | Phase |
| --- | --- |
| Real sign-in with Supabase, real data, API calls | 3 to 7 |
| Student ordering flow, cart, checkout | 3 |
| Faculty, vendor and admin screens beyond the layout shell | 4, 5, 6 |
| Backend, database, payments | 7, 8 |

Screens in Phase 2 use clearly labelled DEMO placeholder data held in the frontend. Nothing pretends to work: a button that has no backend yet is visibly marked as a preview.

### Web only

SreyasEats is a responsive website. Students and staff open it in Chrome, Safari or any modern browser on a phone, tablet, laptop or desktop. There is no Play Store or App Store app, and no native tooling is installed.

## Brand direction

SreyasEats borrows Sreyas's own navy, royal blue and gold, and adds warm food-friendly neutrals, so it feels like part of the campus without copying the college logo.

### What Sreyas's website actually uses

Read from the stylesheet of [sreyas.ac.in](https://sreyas.ac.in/) on 15 December 2026:

| Token on sreyas.ac.in | Value | Where it appears |
| --- | --- | --- |
| `--brand-navy` | #0E2A66 | Headings, dark text |
| `--brand-royal` | #1850B0 | Links, highlights |
| `--brand-gold` | #F7D36B | Accents |
| `--brand-gold-dark` | #E0AB2A | Accent borders, hover |
| "Apply Now" button | #FFC107 background, #0B1F4D text | Main call to action |
| `--soft-bg` | #FBFDFF | Page background |
| Body text | #1E293B | Paragraphs |
| Font | DM Sans | Everything |

The college's tagline on the same page is "Doing the right thing, at the right time", which fits a pre-order app nicely; we would only use it with permission.

### Proposed SreyasEats palette (for your review)

| Role | Proposed value | Use |
| --- | --- | --- |
| Primary | Navy #0E2A66 | Headers, primary text on light surfaces, vendor and admin chrome |
| Interactive | Royal #1850B0 | Links, selected tabs, focus rings, secondary buttons |
| Appetite accent | Gold #FFC107 with navy text | The one main action per screen: Add to cart, Place order, Accept |
| Warm neutrals | Cream scale from about #FFFBF3 to #3A3226 | Page and card backgrounds behind food, so photos look warm rather than clinical |
| Status | Green, amber, red and blue (exact values set in Phase 2 after contrast checks) | Order and payment badges, always paired with an icon and text, never colour alone |
| Labels | Striped amber DEMO badge; violet SIMULATED banner | Impossible to confuse with real status colours |

Contrast rules we will hold: gold is never used for text on white (it fails WCAG AA); navy on gold, white on navy and white on royal all pass comfortably, and every pair is checked with a contrast tool before Phase 2 closes.

### Type, style and motion

- **Font:** DM Sans, the college's own font, self-hosted with the free `@fontsource` package (no external font requests). Bold weights for headings, tabular numbers for prices and times.
- **Glass and soft depth (Phase 0's glassmorphism and neumorphism):** glass (frosted, translucent) only where content scrolls underneath: the top bar, the bottom navigation and the floating cart bar. Soft-depth shadows on cards and buttons. Pure neumorphism (grey on grey) is avoided because it fails contrast; every surface keeps a visible edge.
- **Motion:** 150 to 250 ms transitions, a gentle lift on food cards, a spring when an item drops into the cart, a calm status-timeline animation. Everything switches off when the device asks for reduced motion.
- **Logo:** a text wordmark "SreyasEats" with the tagline "Tap. Order. Eat." No official Sreyas logo until permission is recorded (Phase 0 assumption 14).
- **Food photos:** until the canteen provides real photos, cards use a warm illustrated placeholder marked DEMO; any stock photo we add must be free to use and labelled.

## Responsive web layout

One web app, one codebase, one address. Each portal is a group of routes with its own layout, and every layout adapts to the screen width instead of having separate phone and desktop versions.

### Breakpoints

We use Tailwind's standard breakpoints and design mobile-first: the base styles are for a 360 px phone, and wider screens add to them.

| Name | Minimum width | Typical device |
| --- | --- | --- |
| (base) | 0 px | Phones, designed and tested at 360 px |
| `sm` | 640 px | Large phones in landscape |
| `md` | 768 px | Tablets in portrait |
| `lg` | 1024 px | Tablets in landscape, small laptops |
| `xl` | 1280 px | Laptops and desktops |

### How each portal adapts

| Portal | Phone | Tablet | Laptop and desktop |
| --- | --- | --- | --- |
| Student | Bottom navigation (Menu, Orders, Profile), one-column food list, floating cart bar | Two-column food grid, cart as a bottom sheet | Top navigation, three- or four-column grid, cart as a side panel |
| Faculty | Same as student, plus staffroom and delivery slot in checkout | Same as student | Same as student |
| Vendor | Board as tabs (New, Preparing, Ready, Out for delivery); runner view built for one-hand use | Primary target: board columns side by side in landscape, large buttons | Full board with filters and the order detail beside it |
| Admin | Usable stacked cards behind a menu button, for quick checks | Collapsible sidebar | Primary target: sidebar plus dashboard tables and charts |

### Role-based routes in one app

- `/student/*`, `/faculty/*`, `/vendor/*`, `/admin/*` are route groups, each with its own layout and its own login page (`/student/login` and so on).
- A route guard (`RequireRole`) checks the signed-in user's role. In Phase 2 it reads a DEMO role switcher on the `/design` page; from Phase 7 it reads `GET /api/v1/me`. A user who opens the wrong portal is sent to their own.
- `/sim/*` holds the simulated payment pages (layout only in Phase 2), always under the SIMULATED banner.
- The landing page `/` explains SreyasEats and links to the four portals.

### How we will test it

Every screen is checked at 360, 768 and 1280 px widths with the browser's device toolbar, and on your own phone by opening the laptop's address over the same Wi-Fi network.

## Design system contents

The design system is two things: **tokens** (named values such as `color-primary` or `radius-card`) defined once in CSS, and **components** that only use those tokens. Change a token and every screen follows, which is what makes a product look consistent.

### Tokens

| Group | Examples |
| --- | --- |
| Colour | primary, interactive, accent, neutral 50 to 900, surface, glass surface, success, warning, danger, info, demo, simulated |
| Typography | font family (DM Sans), sizes from 12 to 32 px, weights 400, 500, 700, line heights, tabular numbers |
| Spacing | 4 px scale (4, 8, 12, 16, 24, 32, 48) |
| Radius | small for inputs, medium for buttons, large for cards and sheets, full for pills |
| Elevation | soft-depth shadows in three levels; glass blur for sticky bars |
| Motion | durations (fast 150 ms, base 200 ms, slow 250 ms), one easing curve, reduced-motion fallbacks |
| Layout | breakpoints, max content width, bottom-navigation height, safe-area padding for phones with notches |

With Tailwind CSS version 4, these tokens live in one CSS file using its `@theme` block, so they become Tailwind classes automatically.

### Components built in Phase 2

| Component | Variants and states |
| --- | --- |
| Button | primary (gold), secondary (royal outline), ghost, danger; loading, disabled; 44 px minimum height |
| Input, Select, Search field | default, focus, error, disabled; label and helper text |
| Card | plain, glass, interactive (lift on hover or press) |
| FoodCard | photo or DEMO placeholder, name, price in ₹, veg or non-veg marker, prep time, sold-out state, add and quantity stepper |
| Badge | order status (all 14), payment status (all 11), DEMO, SIMULATED, veg or non-veg |
| StatusTimeline | order progress for pickup and delivery |
| Modal and BottomSheet | bottom sheet on phones, centred modal on larger screens |
| Toast | success, error, info |
| Skeleton and EmptyState | loading placeholders; friendly empty lists |
| Navigation | bottom navigation (phone), top bar, vendor tab bar, admin sidebar |
| PortalLayout | one layout per portal, built from the pieces above |
| SimulatedBanner and DemoRibbon | always-visible labels from Phase 0 |

Icons come from Lucide React. Animations use Motion for React, the library previously called Framer Motion: we install the `motion` package and import from `motion/react`.

### The `/design` gallery

A page inside the app that shows every token and every component in every state, at any screen width. It is our checklist for reviews and the place you will check Phase 2's work.

## What to install on Windows

Four free programs are all Phase 2 needs. Python, the backend tools and anything for native mobile apps are not installed now.

### Programs

| # | Program | Why | Where | Check it worked (PowerShell) |
| --- | --- | --- | --- | --- |
| 1 | Node.js 26 LTS (includes npm) | Runs Vite, installs packages | [nodejs.org](https://nodejs.org/), Windows Installer (.msi), keep the default options | `node -v` shows v26, `npm -v` shows a version |
| 2 | Git for Windows | Version control, GitHub | git-scm.com, default options (choose VS Code as the editor when asked) | `git --version` |
| 3 | Visual Studio Code | Code editor | code.visualstudio.com | Opens; `code --version` in a new terminal |
| 4 | Google Chrome | Testing, DevTools device toolbar | Already installed | Open DevTools with F12 |

Node.js 26 is the current Long-Term Support line: it [entered LTS in October 2026](https://nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule), and the Node.js project advises using only LTS releases for real applications. We check exact package versions again on the day we install, because Tailwind, Vite and their plugins release often.

### VS Code extensions

- **ESLint**: highlights code mistakes as you type.
- **Prettier**: formats code the same way every time.
- **Tailwind CSS IntelliSense**: autocompletes Tailwind classes and shows the colour behind each token.
- Optional: **Error Lens**, which shows errors inline next to the line.

### One-time setup

1. Create the folder: `mkdir C:\dev` in PowerShell.
2. Tell Git who you are: `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"` (the email of your GitHub account).
3. Create a free GitHub account if you do not have one, and an empty **private** repository named `SreyasEats` (no README, so the first push is clean).

### Two Windows gotchas we will handle together

- **"Running scripts is disabled on this system"** when you type `npm` in PowerShell: Windows blocks npm's PowerShell script by default. The fix is one command, `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, which allows scripts you install yourself. We will run it only if the error appears.
- **Opening the app on your phone:** the dev server must listen on your Wi-Fi network (`npm run dev -- --host`), and Windows Firewall will ask once; allow it on **private** networks only, never public ones.

### Packages installed inside the project (during implementation, not now)

| Package | Purpose |
| --- | --- |
| Vite React TypeScript template | Project skeleton |
| `tailwindcss`, `@tailwindcss/vite` | Styling and tokens |
| `react-router` | Routes and portals |
| `motion` | Animations (Motion for React) |
| `lucide-react` | Icons |
| `@fontsource/dm-sans` | Self-hosted DM Sans font |
| `prettier`, `prettier-plugin-tailwindcss` (dev only) | Consistent formatting, sorted class names |

`@tanstack/react-query` and `@supabase/supabase-js` wait until the phases that call the API and sign users in.

## How the frontend is structured

Phase 2 creates the part of the approved Phase 1 frontend structure that the design system and layouts need; the feature folders stay empty until their phases. Two small additions support Phase 2 without changing the architecture: a `demo/` folder for clearly labelled placeholder data, and the `/design` gallery.

### Files created in Phase 2

```text
C:\dev\SreyasEats\
  README.md
  .gitignore
  frontend/
    index.html
    package.json
    vite.config.ts            React + Tailwind plugins, dev server on the local network
    tsconfig.json
    .prettierrc
    src/
      main.tsx                starts React, imports the global CSS
      app/
        router.tsx            all routes and portal groups
      design-system/
        tokens.css            @theme tokens: colours, type, spacing, radius, shadows, motion
        components/           Button, Input, Card, FoodCard, Badge, StatusTimeline,
                              Modal, BottomSheet, Toast, Skeleton, EmptyState,
                              SimulatedBanner, DemoRibbon
        layout/               BottomNav, TopBar, VendorTabs, AdminSidebar
      portals/
        student/              StudentLayout + placeholder home
        faculty/              FacultyLayout + placeholder home
        vendor/               VendorLayout + placeholder board
        admin/                AdminLayout + placeholder dashboard
      auth/
        RequireRole.tsx       route guard (DEMO role switcher in Phase 2)
        LoginPage.tsx         one component, four portal variants (UI only)
      features/
        designGallery/        the /design page
      demo/
        menu.demo.ts          DEMO menu items and prices, labelled as such
        orders.demo.ts        DEMO orders in every status, for badges and timelines
      lib/
        money.ts              paise to ₹ formatting
        time.ts               IST display
```

### Routes in Phase 2

| Route | Shows |
| --- | --- |
| `/` | Landing page: what SreyasEats is, links to the four portals |
| `/student/login`, `/faculty/login`, `/vendor/login`, `/admin/login` | Login screens (UI only, no real sign-in yet) |
| `/student`, `/faculty` | Mobile-first layout with bottom navigation and DEMO food cards |
| `/vendor` | Board layout with the four columns and DEMO order cards |
| `/admin` | Dashboard layout with sidebar and DEMO summary cards |
| `/sim/checkout` | SIMULATED payment page layout (buttons do nothing yet, and say so) |
| `/design` | Design-system gallery with a DEMO role switcher |
| anything else | Friendly 404 page |

### How data flows now and later

- **Phase 2:** components receive DEMO data from `src/demo/` through props. No network calls.
- **Phase 3 onward:** the same components receive real data from the FastAPI API through React Query hooks in each feature folder. Because components only take props, swapping the source does not change them.
- Prices are always paise in data and formatted to rupees only for display, matching the backend design.

## Phase 2 step plan

Phase 2 is built in eight small steps. Each step follows our agreed format: what we build, the concepts, why, complete files with exact paths, Windows commands, how to test, an exercise and interview questions. Each step waits for you to confirm that it works on your laptop before the next one starts.

| Step | Builds | You test |
| --- | --- | --- |
| 1 | Install and verify Node.js, Git, VS Code and its extensions; create `C:\dev` | Version commands print the expected versions |
| 2 | Create the Vite React TypeScript project, Prettier, `.gitignore`, README; first commit and push to GitHub | `npm run dev` opens the starter page; the repo appears on GitHub |
| 3 | Tailwind CSS, design tokens, DM Sans font, the first `/design` page showing colours and type | Tokens render; contrast pairs pass a contrast checker |
| 4 | Button, Input, Card, Badge (all order and payment statuses, DEMO, SIMULATED) | Every state in the gallery, keyboard focus visible |
| 5 | FoodCard, StatusTimeline, Modal and BottomSheet, Toast, Skeleton, EmptyState, banners, motion with reduced-motion fallback | Animations feel subtle; switching on reduced motion in Windows stops them |
| 6 | Router, four portal layouts, login screens (UI only), RequireRole with the DEMO role switcher, 404 | Each portal at `/student`, `/faculty`, `/vendor`, `/admin`; wrong role redirected |
| 7 | Responsive and accessibility pass | 360, 768 and 1280 px in Chrome; real phone over Wi-Fi; Lighthouse accessibility report |
| 8 | Phase 2 completion report and progress summary | You approve Phase 2 |

At the end of Phase 2 you can demo a polished, responsive SreyasEats shell on any device, clearly labelled DEMO, with no fake functionality.

## Decisions to confirm before implementation

All six recommendations were APPROVED on 15 December 2026, and Phase 2 Step 1 is approved to start.

| # | Decision | Recommendation | Alternative |
| --- | --- | --- | --- |
| 1 | Palette | Sreyas navy, royal and gold, plus warm cream neutrals, as proposed above | Adjust any colour after seeing it in the `/design` gallery |
| 2 | Font | DM Sans everywhere (the college's own font) | Add a separate display font for big headings |
| 3 | Glass and soft depth | Glass only on sticky bars and the cart bar; soft-depth cards; visible edges for contrast | Heavier glass effects (harder to keep readable) |
| 4 | Node.js version | Node.js 26 LTS | Node.js 24 LTS, also supported |
| 5 | Food images in Phase 2 | Warm illustrated placeholders marked DEMO | Free-licence stock photos, labelled DEMO |
| 6 | Dark mode | Light theme only in Phase 2; tokens named so a dark theme can be added later | Build dark mode now (more work in every component) |

### Additional approved requirements

- **The DEMO role switcher and frontend route guards are never security.** They exist only to preview the portals. Real sign-in comes from Supabase Auth, and every role check that protects data happens on the server in FastAPI (Phase 1 design). The switcher is removed from production builds.
- **Student experience first.** The food menu, food cards, cart preview and mobile bottom navigation get the most design attention and review time. Faculty, vendor and admin each keep a professional, role-specific design.

Only Step 1 (installing and verifying tools) is approved so far; no project code is written until Step 2 is approved. Phase 2 then runs one step at a time, and Phase 3 starts only after you approve the Phase 2 completion report.

## Progress log

| Step | Status | Verified result |
| --- | --- | --- |
| 1 Tools | Complete, 15 December 2026 | Node.js v26 (upgraded from v24), npm 11.21.3, Git 2.55.0 with name, GitHub noreply email and default branch `main`, VS Code 1.150.0 with ESLint, Prettier and Tailwind CSS IntelliSense, folder `C:\dev`, empty private repo `Ro16haan/SreyasEats` |
| 2 Project setup | Complete, 16 December 2026 | Vite 8.4.3 + React 19 + TypeScript 6 in `frontend/`; Prettier 3.10.3 with `.prettierrc`, `.prettierignore`, `format` and `format:check` scripts; format check, lint and build pass; root `.vscode/settings.json` (Prettier as formatter, PowerShell terminal, no automatic Python activation), root `.gitignore` (secrets, dependencies, builds, Python), `.gitattributes` (LF line endings), `README.md`; first commit `d0ecbac` pushed to `main` on GitHub |
| 3 Tailwind, tokens, fonts | Complete, 16 December 2026 | Tailwind CSS 4.3 through the Vite plugin; `tokens.css` with the approved palette (Tailwind default colours removed), DM Sans 400, 500 and 700 self-hosted, radius, shadows, motion and glass tokens; `/design` gallery with live contrast checks; format check, lint and build pass on the laptop; look approved; commit `6834722` pushed. The 23 required colour pairs pass WCAG AA. Confirmed and passed on the laptop: font and colours, the contrast box, the 360 px responsive width and the home page placeholder |
| 4 Core components | Complete, 16 December 2026 | Button (primary, secondary, ghost, danger; loading, disabled; 44 px minimum), Input, Select and SearchField on a shared field frame (label, helper, error linked for screen readers), Card (plain, glass, interactive), Badge (14 order and 11 payment statuses from `status.ts`, DEMO, SIMULATED, veg and non-veg); icons from `lucide-react`; two tokens added (`danger-strong`, `demo-stripe`); all in the `/design` gallery; format check, lint and build pass on the laptop; approved; commit `4198230` pushed successfully to GitHub. All 33 required colour pairs pass WCAG AA, the smallest control is 44 px and keyboard focus shows a 3 px royal ring. All Step 4 visual and accessibility checks confirmed and passed on the laptop |
| 5 Composite components and motion | Complete, 16 December 2026 | FoodCard (vertical and horizontal; available, in cart, at the limit of 5, sold out) with QuantityStepper, CartPreviewBar and illustrated DEMO placeholders; StatusTimeline for all 14 statuses including the counter fallback; Modal and BottomSheet on the native dialog element; accessible Toasts; Skeleton; EmptyState; SimulatedBanner and DemoRibbon; Motion for React with reduced-motion support; DEMO menu data; all in the /design gallery. Pre-handover test at 360 and 1280 px: 36 required colour pairs pass WCAG AA, focus handling, Esc and focus return, toast live regions, 44 px buttons and reduced motion all pass. On the laptop: format check, lint and build pass; approved by the user; commit 926866a pushed to GitHub |
| 6 Router, portal layouts, login screens | Approved to start, 16 December 2026; code written, awaiting review on the laptop |  |

Notes: the template's `frontend/.gitignore` was replaced by a single root `.gitignore` that covers the whole repository. Git for Windows converts line endings to CRLF by default; `.gitattributes` keeps this repository on LF so Prettier checks stay consistent.
