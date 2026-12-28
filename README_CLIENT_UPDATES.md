# CreatiX Client Interface & Plan Gating Updates

## What was updated
1. **Strict Client Isolation (`client.html`, `shell.js`)**:
   - Client accounts are redirected exclusively to `client.html` and cannot enter agency pages.
   - `portal.html` now embeds `client.html?preview=1` instead of hardcoded mock data.
   - Menu label standardized to **Tasks & Chat**.
2. **Client AI Demo (`client-ai.js`)**:
   - Matches the `ai.js` human-in-the-loop pattern: drafts only, no automatic sending/publishing/invoicing, scoped to the client workspace.
3. **Plan Gating & EN/AR + RTL (`client.html`)**:
   - Locked tabs show which plan is required (`Plan 1`–`Plan 4`) and a contact action.
   - Added `AR` / `EN` toggle with `dir="rtl"` / `dir="ltr"` support.
   - Print CSS hides navigation and AI panels so quotes/views export cleanly.

## Front-end vs Back-end Note
- Front-end gating and `localStorage` state are suitable for demos and UX walkthroughs.
- Real enforcement (role/plan checks, per-tenant isolation, `403` errors, and empty-workspace vs. demo-seed separation) must be enforced server-side.

## Dashboard & Booking updates
- **Dashboard**: KPI counters, "AI in your pipeline" and the client pipeline were removed. Each person sees *My to-do today* (they can add their own tasks), *Upcoming meetings* and *Needs attention*. The lower blocks depend on the role (Owner, Account Manager, Media Buyer, Social Media, Creative, Shopify Specialist).
- **Booking & Intake**: book as a *New client* or a *Current client*. Bookings feed *Upcoming meetings*. Plans 1-2 get an external meeting link (the owner's own link, or a free Jitsi room per booking). Plans 3-4 open the Creatix Meeting Room.
- Data is stored in `localStorage` (demo). A real client booking link and meeting links need a backend.
- **Owner dashboard selector**: the owner can open any team member's dashboard (read-only) from the "View as" menu.
- **Meeting host**: each booking has a host (Booking & Intake). Slots are free per host. Each person sees only their own meetings on the dashboard; the owner sees all.

## Booking, meeting link and reminders (client interface plans only)
- **Plans 3-4 (client interface)**: Booking & Intake has a real scheduler. The owner sets availability (days, hours, meeting length, minimum notice). The client picks a day on the calendar and a free time (Cairo time), the same host cannot be booked twice, and the client gets a meeting link (`join.html`), an "Add to calendar" file with 24 h and 1 h alerts, and in-page and browser reminders 24 h and 1 h before. The client space (`client.html`) lists the meetings and has the booking button.
- **Plans 1-2**: clients can only send a meeting request (intake and preferred time). The agency confirms by contact. No scheduling, link or reminders.
- `join.html` opens the video room (Jitsi) 10 minutes before the start, after the client accepts the recording consent.
- **Dashboards by role**: Owner, Account Manager, Social Media, Creative (content creator), Media Buyer and Shopify Specialist each get different blocks.
- Reminders run while a Creatix page is open. Emails and background push need the backend. Bookings are stored in `localStorage` until the backend is connected.

## Meeting room, AI preparation and Marketing updates
- **Meeting Room**: the "prepare questions" section is removed (a slim header keeps client, date, writer, attendees). The AI live assistant demo and a "My notes" tab now live in a side bar. Base questions are added automatically the first time.
- **AI preparation** (`ai-prep.html`): "Analyse the brand" and "Suggest the meeting questions" open this page with all the details. Confirming the questions sends them to the meeting room.
- **Marketing** (`marketing.html`): only card titles. Each card opens `marketing-detail.html` (section, content calendar, AI marketing plan). Shared data code is in `mkt.js`.
- **Look & feel**: `polish.css` (small animations, buttons, header, forms).

## Navigation & flow update
- Menu: **Home · Win a client ▾ · Deliver the work ▾ · Team**. Compact dropdowns with numbered steps and one-line help.
- Plain names: Client Requests, Meeting, Brief, Quote, Marketing Plan, Team Briefs, Tasks, Client View (page titles match the menu).
- Every step page shows a step bar (1-8) and "Back / Next step" buttons. Home shows the same bar as a "How it works" guide. All in `shell.js` + `polish.css`.

## Round 3
- Brief: "Project brief" section removed from the page. Tasks: Team chat section removed.
- Client Portal (`client.html`): AI assistant and "Your brief" tab removed; 🔔 Notifications button added (meetings, proposal, delivery calendar, plan approval).
- Client Requests: Sector list added. Meeting page: "Meeting booked / Join the meeting" card on top.
