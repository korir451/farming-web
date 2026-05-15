# AgroSmart Farm Management System

A full-stack (React + Express + MySQL) smart farming management app.

## Tech Stack
- Frontend: React (Vite), React Router, Axios
- Backend: Node.js, Express
- Database: MySQL
- Auth: bcrypt + JWT

## Project Structure (intended)
- `client/` - React (Vite)
- `server/` - Express API
- `database/` - MySQL schema + seed helpers

## Quick Start
> This repo is scaffolded to match the blueprint. Follow the steps below.

### 1) Create & configure MySQL
- Create database using `database/agrosmart.sql`
- Update DB credentials in `server/.env`

### 2) Backend
```bash
cd server
npm install
npm run dev
```

### 3) Frontend
```bash
cd client
npm install
npm run dev
```

## Notes
- CORS is enabled in backend.
- Frontend calls backend via `client/src/services/api.js`.
- JWT-protected routes use `Authorization: Bearer <token>`.

