# MindEdge

AI-powered mental performance platform for sports teams. Athletes do daily AI check-ins; coaches monitor team readiness.

---

## Quick Start

### 1. Get a Gemini API Key (free, no credit card)

Go to **https://aistudio.google.com** → sign in → click **"Get API key"** → Create API key.

### 2. Set up environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in your key:
```
GEMINI_API_KEY=your_actual_key_here
SESSION_SECRET=any-random-string-here
PORT=3001
```

### 3. Install dependencies

```bash
npm run setup
```

### 4. Run database migrations

```bash
npm run db:migrate
```

### 5. Seed test data

```bash
npm run db:seed
```

### 6. Start the app

```bash
npm run dev
```

Frontend: **http://localhost:5173**
Backend API: **http://localhost:3001**

---

## Test Accounts

| Role | Email | Password |
|---|---|---|
| Coach | coach@test.com | test123 |
| Athlete (high scores) | athlete1@test.com | test123 |
| Athlete (mid scores) | athlete2@test.com | test123 |
| Athlete (trending down ⚠️) | athlete3@test.com | test123 |
| Athlete (variable) | athlete4@test.com | test123 |

Team join code: **ABC123**

---

## What's Pre-Seeded

- **1 coach** with a team "Thunder FC"
- **4 athletes** with 7 days of historical check-ins and readiness scores
  - athlete3 (Alex Rivera) trends from 70 → 35 over 7 days — triggers the alert flag in the coach dashboard
- **6 mental performance sessions** with full guided scripts

---

## Features

| Feature | Description |
|---|---|
| AI Daily Check-In | 5-7 exchange conversation with Gemini acting as a sports psychologist |
| Readiness Score | 0-100 score generated after each check-in (red/yellow/green) |
| 30-Day Trend | Line chart showing score history per athlete |
| Session Library | 6 guided mental performance sessions (8–15 min each) |
| Coach Dashboard | Roster view with alerts, sparklines, team average score |

---

## Tech Stack

- **Frontend**: Vite + React 18 + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **Database**: SQLite via better-sqlite3 + Drizzle ORM
- **AI**: Google Gemini 1.5 Flash via @google/generative-ai

To migrate to PostgreSQL: swap `drizzle-orm/better-sqlite3` for `drizzle-orm/postgres-js` and update the schema driver — query code stays the same.

---

## Project Structure

```
├── client/          # Vite React frontend (port 5173)
├── server/          # Express API (port 3001)
│   ├── src/
│   │   ├── db/      # Schema, migrations, seed
│   │   ├── routes/  # API endpoints
│   │   ├── services/# Gemini AI integration
│   │   └── data/    # Session scripts & seed conversations
├── .env.example
└── package.json     # Root scripts
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run setup` | Install all dependencies |
| `npm run dev` | Start both frontend and backend |
| `npm run db:migrate` | Create database tables |
| `npm run db:seed` | Populate test data (resets existing data) |
