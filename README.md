# Zimple ERP — Frontend

Monorepo for the Zimple ERP frontends, built to the client's SRD v3.0:
- **`apps/web`**: Next.js + React + TypeScript (back-office ERP and browser POS)
- **`apps/mobile-app`**: React Native (Expo) + TypeScript (mobile app, Android + iOS)
- **`packages/shared`**: code shared by both: constants, validation, Redux store and helpers

Both apps have the Create Account screen (`/createAccount`), sharing their constants, validation and helpers through `packages/shared`.

## Getting started

```bash
nvm use            # Node 22 LTS
npm install
npm run dev:web    # http://localhost:3000
npm run dev:mobile # Expo dev server for the mobile app
```
