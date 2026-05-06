# Modules

Each subdirectory is a self-contained, opt-in infrastructure module.

## How to use

When starting a new app from this template, tell the AI:
- Target market (Korea / global)
- Revenue model (subscription / ads / free)
- Features needed (AI chat / onboarding / paywall / etc.)

The AI selects the appropriate modules and wires them into the app.

## Available modules

| Category | Module | Status |
|---|---|---|
| Auth | kakao | ✅ Ready |
| Auth | naver | 🔲 Stub |
| Auth | supabase | 🔲 Stub |
| Auth | firebase | 🔲 Stub |
| Database | supabase | 🔲 Stub |
| Database | firebase | 🔲 Stub |
| Payments | portone | 🔲 Stub |
| Payments | revenuecat | 🔲 Stub |
| Ads | admob | ✅ Ready |
| Features | ai-companion | 🔲 Stub |
| Features | onboarding | 🔲 Stub |
| Features | paywall | 🔲 Stub |

## Adding a new module

1. Create a new folder under the appropriate category (e.g., `modules/auth/clerk/`)
2. Add a `README.md` explaining setup steps and required env vars
3. Add an `index.ts` that exports the module's public API
4. Update this file to mark the module as Ready
