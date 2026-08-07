# Orders & Products

SPA для обліку приходів (Orders) і товарів (Products). Тестове завдання dZENcode, рівень Junior+.

## Демо

https://orders-products-frontend.onrender.com/

Розгорнуто на Render (безкоштовний тариф — перший запит після простою може займати до хвилини, поки контейнери "прокидаються").

**Відео-огляд функціоналу:** https://www.loom.com/share/b5f24f95bbe84f5498a7ae9d4fabae7a

## Стек

**Frontend:** Vue 3, Vuex, Vue Router, TypeScript, Bootstrap, vue-i18n, Chart.js (vue-chartjs), Leaflet, Socket.io-client, dayjs
**Backend:** Node.js, Express (JavaScript), Prisma ORM, PostgreSQL, Socket.io, JWT (jsonwebtoken + bcryptjs)
**Тести:** Vitest + @vue/test-utils (frontend), node:test (backend)
**База даних:** PostgreSQL — локально через Docker Compose, на проді — Render Postgres
**DevOps:** Docker, Docker Compose (db + backend + frontend), Render

## Функціонал

- **Orders** — список приходів з кількістю продуктів, датою створення у двох форматах, сумою у двох валютах (UAH/USD). Клік по приходу відкриває панель деталей поруч зі списком продуктів усередині нього, включно з картою складу (Leaflet), якщо для приходу задані координати.
- **Products** — список продуктів з фільтром по типу (селект), графік розподілу продуктів по типах (Chart.js), ціна та назва приходу для кожного продукту.
- **Видалення** — у приходів і в кожного продукту окремо, з попапом підтвердження. Потребує авторизації.
- **Авторизація** — реєстрація та вхід по email/паролю (JWT), токен зберігається в localStorage і переживає перезавантаження сторінки.
- **TopMenu** — годинник у реальному часі + лічильник активних сесій браузера через WebSocket (Socket.io).
- **NavigationMenu** — роут-навігація Orders/Products.
- **i18n** — перемикання UA/EN (vue-i18n), синхронізовано з локаллю дат (dayjs).
- Lazy loading сторінок, анімовані переходи між роутами.
- Unit-тести на ключову логіку store-модулів, утиліт форматування та компонентів.

## Швидкий старт

### Варіант A — весь стек у Docker (найпростіше)

```bash
git clone <repo-url>
cd orders-products
cp .env.example .env
cp .env.example backend/.env
# заповнити POSTGRES_*/JWT_SECRET/ADMIN_*/VITE_* у обох файлах
docker compose up --build
```

`docker-compose.yml` бере `POSTGRES_*`/`VITE_*` з кореневого `.env` (для підстановки змінних і build-args фронтенда), а `JWT_SECRET`/`CLIENT_URL`/`ADMIN_*` — з `backend/.env`, тому заповнити треба обидва файли. Піднімає одразу PostgreSQL + backend + frontend у контейнерах (backend сам виконує міграції та сід при старті). Застосунок — на `http://localhost:8080`, API — на `http://localhost:3000`.

### Варіант B — локальна розробка (БД в Docker, backend/frontend напряму)

#### 1. Клонування і змінні оточення

```bash
git clone <repo-url>
cd orders-products
cp .env.example backend/.env
cp .env.example frontend/.env
```

У `backend/.env` заповніть `DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`/`ADMIN_PASSWORD` (сідиться як перший користувач). У `frontend/.env` — `VITE_API_URL` і `VITE_SOCKET_URL` (за замовчуванням `http://localhost:3000`).

#### 2. База даних (Docker)

```bash
docker compose up -d db
```

Піднімає локальний PostgreSQL на порту `5432` з параметрами з `.env`.

#### 3. Backend

```bash
cd backend
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```

API буде доступне на `http://localhost:3000`. `npx prisma studio` — переглянути дані в БД через браузер.

#### 4. Frontend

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
docker-compose.yml   PostgreSQL + backend + frontend
```

## Відомі обмеження

- SSR не реалізовано (чистий SPA на Vite, без Nuxt) — свідомий вибір для проєкту без вимог до SEO/first-paint.
- Безкоштовний тариф Render "засинає" без трафіку — перший запит після простою повільніший.
