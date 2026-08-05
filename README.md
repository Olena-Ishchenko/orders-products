# Orders & Products

SPA для обліку приходів (Orders) і товарів (Products). Тестове завдання dZENcode, рівень Junior+.

## Стек

**Frontend:** Vue 3, Vuex, Vue Router, TypeScript, Bootstrap, Socket.io-client, dayjs
**Backend:** Node.js, Express (JavaScript), Prisma ORM, PostgreSQL, Socket.io, JWT (jsonwebtoken + bcryptjs)
**База даних:** PostgreSQL — локально через Docker Compose, на проді — Render Postgres
**DevOps:** Docker, Docker Compose

## Функціонал

- **Orders** — список приходів з кількістю продуктів, датою створення у двох форматах, сумою у двох валютах (UAH/USD). Клік по приходу відкриває панель деталей поруч зі списком продуктів усередині нього.
- **Products** — список продуктів з фільтром по типу (селект), ціна та назва приходу для кожного продукту.
- **Видалення** — у приходів і в кожного продукту окремо, з попапом підтвердження. Потребує авторизації.
- **Авторизація** — реєстрація та вхід по email/паролю (JWT), токен зберігається в localStorage і переживає перезавантаження сторінки.
- **TopMenu** — годинник у реальному часі + лічильник активних сесій браузера через WebSocket (Socket.io).
- **NavigationMenu** — роут-навігація Orders/Products.
- Lazy loading сторінок, анімовані переходи між роутами.

## Швидкий старт

### 1. Клонування і змінні оточення

```bash
git clone <repo-url>
cd orders-products
cp .env.example backend/.env
cp .env.example frontend/.env
```

У `backend/.env` заповніть `DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`/`ADMIN_PASSWORD` (сідиться як перший користувач). У `frontend/.env` — `VITE_API_URL` і `VITE_SOCKET_URL` (за замовчуванням `http://localhost:3000`).

### 2. База даних (Docker)

```bash
docker compose up -d db
```

Піднімає локальний PostgreSQL на порту `5432` з параметрами з `.env`.

### 3. Backend

```bash
cd backend
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```

API буде доступне на `http://localhost:3000`. `npx prisma studio` — переглянути дані в БД через браузер.

### 4. Frontend

```bash
cd frontend
npm install
npm run dev
```

Застосунок буде доступний на `http://localhost:8080`.

### Вхід у застосунок

Після сіда вже існує один користувач з даними з `ADMIN_EMAIL`/`ADMIN_PASSWORD`. Також можна зареєструвати новий акаунт прямо на сторінці `/login`.

## Змінні оточення

Усі змінні описані в `.env.example` в корені репозиторію — і backend, і frontend беруть звідти свою копію (`backend/.env`, `frontend/.env`).

## Структура репозиторію

```
backend/    Express API (JS) + Prisma-схема, міграції, сід
frontend/   Vue 3 + TypeScript SPA
docker-compose.yml   PostgreSQL + backend (dev)
```

## У розробці

- i18n (UA/EN), графік по типах продуктів, карта складу (Leaflet)
- Unit-тести, лінт-конфіг фронтенду
- Docker-сервіс для frontend, розгортання на Render
