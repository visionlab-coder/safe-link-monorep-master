# Safe-Link Monorepo

## 🏗 Project Structure

- `apps/mobile`: Expo (React Native) app for Workers & Managers.
- `apps/web`: Vite (React) app for HQ Admin & Web Dashboard.
- `packages/shared`: Shared TypeScript types and utilities.
- `supabase`: Database migrations and Edge Functions.

## 🚀 Getting Started

### Prerequisites

- Node.js & npm
- Supabase CLI

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Mobile App

```bash
npm run dev:mobile
# or
cd apps/mobile && npm start
```

### 3. Run Web App

```bash
npm run dev:web
# or
cd apps/web && npm run dev
```

### 4. Supabase Local Dev (Optional)

```bash
supabase start
supabase functions serve
```

## 🩺 Health Check

- Edge Function: `functions/health`
- Response: `{"ok":true, "version":"0.1"}`
