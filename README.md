# Orders & Products

SPA-application built with Vue 3 + Node.js + PostgreSQL.

## Tech Stack

**Frontend:** Vue 3, VueX, Vue Router, TypeScript, Bootstrap, vue-i18n, Chart.js, Leaflet, Socket.io-client  
**Backend:** Node.js, Express, TypeScript, Prisma ORM, Socket.io, JWT  
**Database:** PostgreSQL (Supabase)  
**DevOps:** Docker, Docker Compose, Render

## Features

- Orders management with expandable details and delete confirmation
- Products list with filter by type
- Real-time clock and active sessions counter (WebSocket)
- JWT authentication
- Multilingual UI (Ukrainian / English)
- Charts and Maps
- Lazy loading routes

## Quick Start (Docker)

```bash
git clone https://github.com/Olena-Ishchenko/orders-products.git
cd orders-products
cp .env.example .env
# Fill in your DATABASE_URL and JWT_SECRET in .env
docker compose up --build
```

App will be available at: http://localhost:8080  
API will be available at: http://localhost:3000

## Quick Start (without Docker)

### Backend

```bash
cd backend
npm install
cp ../.env.example .env
# Fill in .env
npx prisma migrate dev
npx prisma db seed
npm run dev
```

### Frontend

```bash
cd frontend
npm install
cp ../.env.example .env
npm run dev
```

## Environment Variables

See `.env.example` for all required variables.

## Live Demo

Coming soon.
