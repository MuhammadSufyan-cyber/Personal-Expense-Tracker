# Personal Expense Tracker

Full-stack web app to record income and expenses.

## Tech stack

- Frontend: Next.js
- Backend: Node.js and Express
- Database: Supabase (PostgreSQL)
- Hosting: Vercel

## Features

- Add, view, edit and delete records
- Search by title and filter by category
- Total Income, Total Expense and Balance cards
- Client-side and server-side validation, loading and error states

## Run locally

1. Run `backend/schema.sql` in the Supabase SQL Editor.
2. Copy `backend/.env.example` to `backend/.env` and fill in your values.
3. Copy `frontend/.env.example` to `frontend/.env.local`.
4. Start the backend (http://localhost:5000):

   ```
   cd backend
   npm install
   npm start
   ```

5. In a second terminal, start the frontend (http://localhost:3000):

   ```
   cd frontend
   npm install
   npm run dev
   ```

## Environment variables

| File | Variable | Purpose |
| --- | --- | --- |
| backend/.env | `PORT` | API port |
| backend/.env | `SUPABASE_URL` | Supabase project URL |
| backend/.env | `SUPABASE_SERVICE_ROLE_KEY` | Secret key, backend only |
| backend/.env | `FRONTEND_URL` | Allowed CORS origin |
| frontend/.env.local | `NEXT_PUBLIC_API_URL` | Backend URL |
