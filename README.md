# Loan Management System (CreditSea LMS)

A loan management system with working JWT authentication and a MongoDB backend — but the loan lifecycle itself is **not built yet**. See [Status](#status) before judging what this repo does.

## Status

**Auth works; the loan lifecycle does not exist yet.** Verified 30 Nov 2026.

What works today:

- `POST /api/auth/signup`, `POST /api/auth/login`, `GET /api/auth/me` (with JWT) — verified against a real MongoDB
- `GET /` → `LMS API Running`
- `User` model (name, unique email, bcrypt-hashed password, role enum Admin / Borrower / Sales / Sanction / Disbursement / Collection)
- JWT helper (7-day expiry) and auth middleware (verifies the Bearer token; **no role check yet** — role gating still needs new middleware)
- Helpers: `utils/bre.ts` (business rules: age 23–50, salary ≥ ₹25,000, employment ≠ Unemployed, PAN regex) and `utils/loanCalc.ts` (interest calculation)

What does **not** exist yet:

- **No loan applications, sanction, disbursement, collection, or sales functionality.** The 5 route files (`applicationRoutes`, `collectionRoutes`, `disbursementRoutes`, `salesRoutes`, `sanctionRoutes`) and their 5 controllers are **0-byte empty files** — they are not implemented at all. Only `/api/auth` is mounted in `backend/src/app.ts`.
- `models/Loan.ts`, `models/Payment.ts`, and `src/scripts/seed.ts` are also **0-byte empty files**, so `npm run seed` does nothing.
- The `frontend/` directory is an **empty 10-file shell** (all files 0 bytes, no pages). The real frontend is the root Next.js app, which is only a landing page ("CreditSea LMS") — its 4 buttons (nav Login / Apply Loan, hero Get Started / Learn More) are dead (plain `<button>` elements with no handler or link), and there is no `/login`, `/signup`, or `/apply` route.
- The login/signup pages under `backend/src/app/login` and `backend/src/app/signup` are **dead code**: no web server serves them, and they hardcode `http://localhost:5000/api/auth/...`, only `alert("Login/Signup API Called")`, and never read the response, store the token, redirect, or show errors.
- `middleware/errorHandler.ts` and `middleware/upload.ts` (multer, 5 MB) exist but are **not wired into `app.ts`**.
- No tests or CI yet.

> The previous README said the 5 route modules "are implemented but not yet wired into the app" and described `frontend/` as "the Next.js app (AuthContext, API client, types)". Both claims were false and have been corrected here.

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15, React 19, Tailwind CSS, TypeScript (root app — landing page only for now) |
| Backend | Node.js, Express.js, TypeScript, Mongoose |
| Database | MongoDB |
| Auth | JWT (`jsonwebtoken`), bcrypt password hashing |
| Uploads | Multer (middleware exists, not wired in) |

## Project structure

```text
loan-management-system/
├── src/app/            # Root Next.js landing page ("CreditSea LMS") — no login/signup/apply routes
├── backend/            # Express + TypeScript API (port 5000)
│   ├── src/
│   │   ├── server.ts       # entry point
│   │   ├── app.ts          # Express app, mounts /api/auth only
│   │   ├── config/db.ts    # MongoDB connection
│   │   ├── routes/         # auth (works); application, sanction, sales,
│   │   │                   # disbursement, collection (0-byte, not implemented)
│   │   ├── controllers/    # authController (works); other five are 0-byte
│   │   ├── models/         # User (works); Loan, Payment (0-byte)
│   │   ├── middleware/     # auth, upload, errorHandler (upload/errorHandler not wired in)
│   │   ├── utils/          # loanCalc, bre, jwt, apiError
│   │   └── scripts/seed.ts # 0-byte, does nothing
│   └── .env.example
└── frontend/           # Empty 10-file shell — not the real frontend; see Status
    └── .env.example
```

## Run it

**Backend** (needs MongoDB running):

```bash
cd backend
cp .env.example .env   # set MONGO_URI and JWT_SECRET
npm install
npm run dev            # nodemon on port 5000
```

**Frontend** (root Next.js landing page only):

```bash
npm install
npm run dev
```

The API root (`GET /`) responds `LMS API Running`. Auth endpoints live
under `/api/auth` — try them with curl:

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name": "Test User", "email": "test@example.com", "password": "password123"}'
```

## Environment variables

Backend (`.env`):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/lms
JWT_SECRET=<your-secret>
```

When the app is finished it will also need a frontend `NEXT_PUBLIC_API_URL`.

## What is needed to finish it

Decisions needed from Shruti before building: (1) which frontend is canonical — root `src/app/` or `frontend/`? (2) what does the Sales role actually do? (3) tenure unit — days or months? (4) is there an EMI schedule / due-date model, or is collection just "record payments until Closed"? (5) are document uploads in scope? (6) purpose / employment / method / type value lists (none defined in the repo). Plus a deploy target and a MongoDB Atlas + `JWT_SECRET` setup. Estimated build effort: ~1.5–2 dev-days once decided.

---

## Author

Built by **Shruti Yadav** — B.Tech ECE, IIIT Kota (Class of 2027). [GitHub](https://github.com/yadavshruti6) · [LinkedIn](https://www.linkedin.com/in/shruti-yadav-57108a2a3/)
