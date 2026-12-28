# Commercial Space Utilization

A prototype for exploring scheduled access to shared equipment or workspace. It makes capacity conflicts visible before stakeholders commit to a schedule, rather than treating total requested time as proof of availability.

## Try it

**[Open the live interactive demo](https://michael-paris-bourseau.taupenectarine256.chatgpt.site/demos/commercial-space-utilization/)** on Michael's professional portfolio. No sign-in or installation required.

Open `index.html` directly in a browser. Select a resource, adjust its unit capacity, add or remove requests, and review demand and conflicts. The schedule covers one illustrative day, 06:00–18:00. All requests and capacities are fictional.

## Method
- A booking requests an integer number of identical resource units over a half-open time interval [start, end).
- The timeline is split at every booking boundary. Demand is the sum of units requested within each segment.
- A conflict occurs where demand exceeds capacity. Back-to-back bookings do not overlap.
- Requested unit-hours = duration × units summed across bookings.
- Available unit-hours = capacity × operating-window duration.
- Requested utilization = requested / available unit-hours. It may exceed 100%; it is not measured utilization or an automatically feasible schedule.
- Conflict duration counts each overloaded time segment once, even if several requests overlap.

A conflict should lead to a conversation about rescheduling, dedicated equipment, operating windows or capacity. The tool does **not** make client or project decisions.

## Files
- `index.html`, `style.css`, `app.js`: browser interface
- `logic.js`: scheduling logic and sample data
- `test.js`: boundary and conflict tests
- `workshop-template.md`: requirements-gathering and follow-up template

Run tests using `node --test test.js`.

## Scope
This AI-assisted portfolio prototype is based on Michael Paris Bourseau's interest in commercial space planning and shared-resource operations. It uses a simplified model and fictional data, not a specific property's floor plan or realized operating performance. It assumes identical resource units, fixed bookings, one day, no required setup or sanitization time unless included by the user, and no staffing or code-compliance constraints. It is not a scheduling optimizer, multi-user system, or source of regulatory guidance.

Professional portfolio: https://michael-paris-bourseau.taupenectarine256.chatgpt.site
