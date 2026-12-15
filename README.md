# HATTRICK SCORING – Multi-sport Tournament Operating System

A local, clickable Next.js prototype for the HATTRICK SCORING product direction.

## Requirements
- Node.js 20.9+ (Node 22 LTS recommended)
- npm

## Run in VS Code
1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open http://localhost:3000

## Current prototype
- Multi-sport landing page: Volleyball, Basketball, Cricket, Football, Badminton, Tennis, Kabaddi and Hockey.
- Create Tournament entry point and sport selection workflow.
- Demo login / registration flow.
- Dashboard with tournament summary.
- Tournament overview and Volleyball live scoring prototype.
- Browser localStorage demo data.

## Demo mode limitations
This is a frontend prototype for checking the UI and workflow locally. Authentication is simulated in the browser; it is NOT secure production authentication. Data is stored in localStorage in the current browser. There is no production database, server-side authorization, multi-user sync, WebSocket, production scoring audit log or broadcast API yet.

Only the Volleyball scoring prototype is currently wired. Other sports are listed as upcoming scoring engines; do not use this demo for official match scoring.

## Next development milestone
Implement secure authentication, PostgreSQL persistence, validated sport-specific scoring engines, server-side scoring transactions, event-sourced match history and broadcast integrations.
