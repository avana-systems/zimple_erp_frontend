# Zimple ERP — Frontend

Monorepo for the Zimple ERP frontends, built to the client's SRD v3.0:
- **`apps/web`**: Next.js + React + TypeScript (back-office ERP and browser POS)
- **`apps/mobile-app`**: empty placeholder (mobile code removed; web only for now)
- **`packages/shared`**: code shared across apps: constants, validation, Redux store and helpers

The web app has the Create Account screen (`/createAccount`), using constants, validation and helpers from `packages/shared`.

## Getting started

```bash
nvm use            # Node 22 LTS
npm install
npm run dev:web    # http://localhost:3000
```
