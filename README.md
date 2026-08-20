# Ticket Booking System

Initial full-stack foundation for a Ticket Booking System, designed for incremental development.

## Stack

- **Client:** React, Vite, JavaScript, CSS
- **Server:** Node.js, Express, JavaScript
- **Database:** MongoDB with Mongoose
- **Authentication:** Clerk (configuration-ready)
- **Realtime:** Socket.IO

## Repository Structure

```text
client/
server/
```

### Server Modules

```text
server/
  config/
  models/
  controllers/
  routes/
  services/
  middleware/
  jobs/
  socket/
```

### Client Modules

```text
client/src/
  components/
  pages/
  services/
```

## Setup

### 1) Install dependencies

```bash
cd server && npm install
cd ../client && npm install
```

### 2) Configure environment

Copy `.env.example` values into environment files as needed for local development.

### 3) Run the apps

In one terminal:

```bash
cd server
npm run dev
```

In another terminal:

```bash
cd client
npm run dev
```

## Health Endpoint

The backend exposes:

- `GET /api/health`

Example response:

```json
{
  "status": "ok",
  "service": "ticket-booking-server",
  "timestamp": "2026-01-01T00:00:00.000Z"
}
```

> Booking, events, users, waitlists, and ticketing logic are intentionally not implemented yet.
