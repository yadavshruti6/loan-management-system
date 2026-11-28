# Loan Management System (CreditSea LMS)

A full-stack loan management system covering the loan lifecycle — applications,
sanction, disbursement, collection, and sales — with JWT authentication and a
MongoDB backend.

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15, React 19, Tailwind CSS, TypeScript |
| Backend | Node.js, Express.js, TypeScript, Mongoose |
| Database | MongoDB |
| Auth | JWT (`jsonwebtoken`), bcrypt password hashing |
| Uploads | Multer |

## What it does

- **Auth** — register / login with JWT (`/api/auth`).
- **Loan applications** — apply, track, and manage loan applications.
- **Sanction** — sanction workflow for approved applications.
- **Disbursement** — disburse sanctioned loans and record payments.
- **Collection** — track repayments and collections.
- **Sales** — sales-side loan sourcing workflows.
- **Helpers** — loan EMI calculation (`loanCalc`) and business-rules
  evaluation (`bre`) in `backend/src/utils/`.

> Status note: the route modules for applications, sanction, sales,
> disbursement, and collection exist under `backend/src/routes/`, but only
> `/api/auth` is mounted in `backend/src/app.ts` so far — the remaining
> routes are implemented but not yet wired into the app.

## Project structure

```
loan-management-system/
├── src/app/            # Root Next.js landing page ("CreditSea LMS")
├── backend/            # Express + TypeScript API (port 5000)
│   ├── src/
│   │   ├── server.ts       # entry point
│   │   ├── app.ts          # Express app, mounts /api/auth
│   │   ├── config/db.ts    # MongoDB connection
│   │   ├── routes/         # auth, application, sanction, sales,
│   │   │                   # disbursement, collection
│   │   ├── controllers/    # route handlers
│   │   ├── models/         # User, Loan, Payment (Mongoose)
│   │   ├── middleware/     # auth, upload, errorHandler
│   │   ├── utils/          # loanCalc, bre, jwt, apiError
│   │   └── scripts/seed.ts # seed script
│   └── .env.example
└── frontend/           # Next.js app (AuthContext, API client, types)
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

**Frontend:**

```bash
cd frontend
npm install
npm run dev
```

The API root (`GET /`) responds `LMS API Running`. Auth endpoints live
under `/api/auth`.

## Environment variables

Backend (`.env`):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/lms
JWT_SECRET=<your-secret>
```

## Notes

- No tests or CI yet.
- Seed data: `npm run seed` in `backend/` (runs `src/scripts/seed.ts`).

## Author

**Shruti Yadav** — B.Tech (ECE), IIIT Kota, graduating May 2027

- 💼 [LinkedIn](https://www.linkedin.com/in/shruti-yadav-57108a2a3/)
- 💻 [GitHub](https://github.com/yadavshruti6)
- 🧩 [LeetCode](https://leetcode.com/u/shrutiyadav7533gmaicom/)
