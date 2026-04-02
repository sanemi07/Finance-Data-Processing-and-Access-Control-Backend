# Zorvyn Finance Dashboard Backend

A small Express + TypeScript backend for a finance dashboard assignment. It covers JWT auth, role checks, financial records, dashboard summaries, pagination, Swagger docs, and a seed script so the project is usable right away.

## Stack

- Node.js
- TypeScript
- Express
- Prisma
- PostgreSQL
- Docker Compose
- Swagger UI
- Zod

## What is in here

- `POST /api/auth/register` and `POST /api/auth/login`
- `GET /api/auth/me`
- CRUD for financial records
- Dashboard summary endpoint backed by real database aggregation
- Middleware-based RBAC with `VIEWER`, `ANALYST`, and `ADMIN`
- Simple pagination with `page` and `limit`
- Seed users and sample transactions
- Swagger UI at `http://localhost:3000/api/docs`

## Running with Docker

1. Make sure Docker is running.
2. From the project root run:

```bash
docker-compose up --build
```

The API will be available at `http://localhost:3000`.

The compose setup starts:

- the Express app on port `3000`
- PostgreSQL on port `5432`

On startup the app runs `prisma db push`, seeds a few users and transactions, and then starts the server.

## Local development

1. Copy `.env.example` to `.env`
2. Adjust the database connection if you want to use a local Postgres instance or a Neon database
3. Install packages and generate the Prisma client

```bash
npm install
npm run prisma:generate
npm run prisma:push
npm run prisma:seed
npm run dev
```

## Environment variables

```env
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/zorvyn?schema=public
JWT_SECRET=change-me
JWT_EXPIRES_IN=1d
```

Neon works fine as long as `DATABASE_URL` points at the hosted database.

## Seed users

All seeded users use the same password: `Password123!`

- Admin: `admin@zorvyn.local`
- Analyst: `analyst@zorvyn.local`
- Viewer: `viewer@zorvyn.local`

## Auth usage

Login first:

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@zorvyn.local","password":"Password123!"}'
```

Then send the token as a bearer token:

```bash
curl http://localhost:3000/api/records \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## API overview

### Authentication

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Financial records

- `GET /api/records?page=1&limit=10`
- `GET /api/records/:id`
- `POST /api/records` `ADMIN only`
- `PUT /api/records/:id` `ADMIN only`
- `DELETE /api/records/:id` `ADMIN only`

### Dashboard

- `GET /api/dashboard/summary?recentLimit=5`

## Example payloads

Register:

```json
{
  "name": "Riya Sen",
  "email": "riya@example.com",
  "password": "Password123!",
  "role": "VIEWER"
}
```

Create financial record:

```json
{
  "amount": 4200,
  "type": "EXPENSE",
  "category": "Operations",
  "date": "2026-03-20T10:00:00.000Z",
  "notes": "Vendor reimbursement"
}
```

Paginated response:

```json
{
  "total": 7,
  "page": 1,
  "pageSize": 10,
  "data": []
}
```

## A couple of design notes

I kept the structure pretty plain on purpose. Controllers stay close to the HTTP layer, services only exist where they remove a bit of repetition or keep a query readable, and Prisma handles the heavy lifting for pagination and aggregation.

I also avoided a larger permissions system because the assignment only needs a few clear role checks. For something like this, readable middleware usually beats a clever abstraction.
