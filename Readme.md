# DailyDose Backend

The REST API behind [DailyDose](https://github.com/YonAndualem/DailyDose), a daily quote app. Quotes are generated with Google Gemini, stored in PostgreSQL and served from Vercel.

**Live API:** [quote of the day](https://daily-dose-backend-yonas-berhanu-andualems-projects.vercel.app/api/quotes/random/of-the-day)

## How it works

- A GitHub Actions job runs every day at midnight UTC and adds new quotes with Gemini.
- The quote of the day is picked once per UTC day, so everyone sees the same one.
- A second workflow cleans up stored quotes.

**Built with:** TypeScript, Express, Drizzle ORM, PostgreSQL (Neon), Google Gemini, Vercel

## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/quotes` | List quotes; filter with `?category=` and `?author=` |
| GET | `/api/quotes/random/of-the-day` | Quote of the day |
| GET | `/api/quotes/:id` | One quote by ID |
| GET | `/api/quotes/uuid/:uuid` | One quote by UUID |
| POST 🔒 | `/api/quotes` | Generate a quote with Gemini; `category` is required |
| PUT 🔒 | `/api/quotes/:id` | Edit a quote |
| DELETE 🔒 | `/api/quotes/:id` | Delete a quote |
| GET | `/api/categories` | List categories |

🔒 needs the `x-api-key` header to match `ADMIN_API_KEY`. If that variable isn't set, these endpoints are disabled.

## Run it locally

You need Node.js 20, a PostgreSQL database and a Gemini API key.

```bash
git clone https://github.com/YonAndualem/DailyDose-Backend.git
cd DailyDose-Backend
npm install
```

Create `.env`:

```
DATABASE_URL=
GEMINI_API_KEY=
ADMIN_API_KEY=
```

`ADMIN_API_KEY` is a long random value you choose, for example from `openssl rand -hex 32`.

Then create the tables, add quotes and start the API:

```bash
npx drizzle-kit push
npm run seed:quotes
npx vercel dev
```

The app is exported as a Vercel function and doesn't open a port by itself, so use `vercel dev` rather than `npm run dev`.
