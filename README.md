# Global Crisis Simulation Platform

Retro black-and-yellow full-stack simulation platform for academic demonstration.

## Stack

- Frontend: React + Vite + Recharts
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Auth: JWT role-based (`student`, `professor`, `researcher`, `admin`)

## Design Patterns Implemented

### Creational
- Singleton: `server/config/dbSingleton.js`, `SimulationEngineSingleton`
- Factory Method: `server/patterns/creational/CrisisFactory.js`
- Builder: `server/patterns/creational/SimulationBuilder.js`
- Prototype: `server/patterns/creational/SimulationPrototype.js`

### Structural
- Facade: `server/patterns/structural/SimulationFacade.js`
- Composite: `server/patterns/structural/CountryComposite.js`
- Decorator: `server/patterns/structural/SimulationDecorators.js`
- Proxy: `server/patterns/structural/PremiumSimulationProxy.js`

### Behavioral
- Strategy: `server/patterns/behavioral/Strategies.js`
- Observer: `server/patterns/behavioral/SimulationObserver.js`
- State: `server/patterns/behavioral/SimulationState.js`
- Mediator: `server/patterns/behavioral/SimulationMediator.js`
- Command: `server/patterns/behavioral/PolicyCommands.js`

## Setup

1. Configure backend env:
   - Copy `server/.env.example` to `server/.env`
   - Set `MONGO_URI` and `JWT_SECRET`

2. Install dependencies:

```bash
npm run install:all
```

3. Run backend:

```bash
npm run dev:server
```

4. Run frontend:

```bash
npm run dev:client
```

## Core API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/simulations/run` (auth)
- `GET /api/simulations/mine` (auth)
- `POST /api/simulations/compare` (auth)
- `GET /api/simulations/:id/export` (auth)
- `GET /api/simulations/admin/all` (auth + role)
- `GET /api/leaderboard`

## UI Highlights

- Black/yellow retro terminal theme
- Pixel font (`Press Start 2P`)
- Arcade-style dashboard and controls
- CRT scanline + flicker effect
- Live simulation playback with charts
- Radar and line chart telemetry panels
- Leaderboard, comparison, and PDF export actions
