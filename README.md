# LedgerLift

A minimal cashflow tracker (SaaS-style) with:
- React + Vite + TypeScript (web)
- Express + Prisma + SQLite + JWT (server)
- Zustand state, Chart.js analytics, Zod validation

## Dev
- Server: http://localhost:4000
- Web:    http://localhost:5173

## Run
npm install
npx prisma migrate dev --name init --workspace @ledgerlift/server
npm run dev
