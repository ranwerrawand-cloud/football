# Football Tournament Management System

This repository contains a starter full-stack architecture for a football tournament platform with:

- JWT authentication with role-based access (`admin`, `referee`, `viewer`)
- Tournament, team, and player management APIs
- Fixture generation service for league and knockout formats
- Live match event updates using Socket.io
- Automatic standings calculation endpoint
- PostgreSQL schema for core domain entities

## Project Structure

- `backend/` Express + Socket.io API
- `backend/db/schema.sql` PostgreSQL schema
- `docs/roadmap.md` phased delivery plan (MVP → V3)

## Quick Start (Backend)

```bash
cd backend
npm install
npm run dev
```

Environment variables:

```bash
PORT=4000
JWT_SECRET=replace_me
DATABASE_URL=postgres://postgres:postgres@localhost:5432/football
```

## Key API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/tournaments`
- `GET /api/tournaments`
- `POST /api/teams`
- `POST /api/players`
- `POST /api/matches/generate/:tournamentId`
- `POST /api/matches/:matchId/events`
- `GET /api/standings/:tournamentId`
- `GET /api/analytics/dashboard`
