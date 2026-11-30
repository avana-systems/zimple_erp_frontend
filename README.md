# Zimple ERP — Frontend

Monorepo for the Zimple ERP frontends, built to the client's SRD v3.0:
- **`apps/web`**: Next.js + React + TypeScript (back-office ERP and browser POS)
- **`apps/owner-app`**: React Native (Expo) + TypeScript (Owner app, Android + iOS)
- **`packages/shared`**: code shared by both (currently the design tokens)

This is a bare setup: each app shows only an "ERP" heading. No screens or routes yet.

See **[TECH_STACK.md](./TECH_STACK.md)** for the full stack, SRD mapping and conventions.

## Getting started

```bash
nvm use            # Node 22 LTS
npm install
npm run dev:web    # http://localhost:3000
npm run dev:owner  # Expo dev server for the owner app
```
