# TijaraAI Merchant Dashboard

TijaraAI is a merchant operations dashboard for managing orders, products,
customers, expenses, delivery, analytics, messages, billing, and AI-assisted
business advice.

The application is split into:

- **Frontend:** Angular 21 dashboard in `Frontend/merchantdashboard`
- **Backend:** Express 5 API in `backend`
- **Database:** MongoDB through Mongoose
- **Production deployment:** Docker Compose with Nginx serving the frontend and
  proxying `/api` requests to the backend

## Features

- Merchant registration, login, JWT authentication, and password changes
- Order, product, customer, expense, and delivery management
- Analytics and monthly business reporting
- Merchant messaging and real-time communication support
- AI advisor integration through Groq or xAI
- Konnect billing checkout integration
- Facebook/Meta webhook support
- Arabic, French, and English language selection

## Prerequisites

- Node.js 22 or later
- npm 11 or later
- A MongoDB database
- Docker Desktop, if using the containerized setup



## Local development

Install dependencies and start the API:

```powershell
cd backend
npm install
npm start
```

In a second terminal, start the Angular development server:

```powershell
cd Frontend\merchantdashboard
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200). The development frontend
uses `http://localhost:5000/api` for API requests.

The backend health endpoint is available at
[http://localhost:5000](http://localhost:5000) and returns an API status
response.

## Docker deployment

Make sure `backend/.env` contains the production values, then run from the
repository root:

```powershell
docker compose up --build -d
```

The dashboard is available at [http://localhost](http://localhost). Nginx
serves the Angular application on port 80 and forwards `/api/` requests to the
backend container on port 5000.

To stop the deployment:

```powershell
docker compose down
```

## Available API areas

The backend mounts these route groups under `/api`:

`auth`, `products`, `orders`, `expenses`, `analytics`, `delivery`, `messages`,
`customers`, `advisor`, and `billing`.

Development-only test routes are mounted under `/api/test` and are not enabled
when `NODE_ENV=production`.

## Project structure

```text
.
├── backend/
│   ├── app.js
│   └── src/
│       ├── Middlware/
│       ├── Model/
│       └── routes/
├── Frontend/
│   └── merchantdashboard/
│       └── src/
└── docker-compose.yml
```

## Useful commands

From `Frontend\merchantdashboard`:

```powershell
npm run build       # Production Angular build
npm run watch       # Development build in watch mode
npm test            # Angular test runner
```

From `backend`:

```powershell
npm start           # Start the API
```