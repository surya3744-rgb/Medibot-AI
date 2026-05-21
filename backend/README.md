# MediBot AI Backend

## Installation

```bash
cd backend
npm install
```

## MySQL Setup

Open MySQL Workbench and run `database/schema.sql`, or run:

```bash
npm run db:schema
```

Update `.env` with your MySQL password, JWT/session secrets, and `XAI_API_KEY`.

## Run

```bash
npm run dev
```

The API runs at `http://localhost:5000/api`.

## Main Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `POST /api/auth/logout`
- `POST /api/chat`
- `GET /api/patient/profile`
- `PUT /api/patient/profile`
- `POST /api/appointments`
- `GET /api/appointments`
- `GET /api/admin/users`
- `GET /api/admin/chats`
- `GET /api/admin/flagged`
- `PUT /api/admin/block-user/:id`
- `GET /api/admin/stats`
- `GET /api/admin/appointments`

## Admin User

Register a normal user, then promote it in MySQL Workbench:

```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

## Safety Behavior

`POST /api/chat` first blocks dangerous prompts, then rejects non-healthcare prompts, then sends allowed medical prompts to xAI Grok.

## Public vs Protected Routes

Public:

- `POST /api/chat`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`

Protected with JWT:

- `GET /api/chat/history`
- `GET /api/patient/profile`
- `PUT /api/patient/profile`
- `POST /api/appointments`
- `GET /api/appointments`

Protected with JWT and admin role:

- `GET /api/admin/users`
- `GET /api/admin/chats`
- `GET /api/admin/flagged`
- `PUT /api/admin/block-user/:id`
- `GET /api/admin/stats`
- `GET /api/admin/appointments`
