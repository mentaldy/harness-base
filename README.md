# harness-base

A GitHub Template repository for building mobile apps (iOS + Android) fast.

## Start a new app

1. Click **"Use this template"** on GitHub → create a new repo
2. Clone the new repo
3. Copy `.env.example` to `.env` and fill in values
4. Tell the AI which modules your app needs (see `modules/README.md`)
5. Run `npm install && npx expo start` to verify the app loads

## Requirements

- Node.js 18+
- EAS CLI: `npm install -g eas-cli`
- Expo account: https://expo.dev (free)

## Module system

See `modules/README.md` for available modules and how to activate them.

## Build and submit to stores

```bash
# Build for production (both platforms)
eas build --platform all --profile production

# Submit to App Store + Play Store
eas submit --platform all --profile production
```

Before submitting, fill in the `submit` section of `eas.json` with your Apple and Google credentials.

> **Security note:** Do not commit real Apple ID, Team ID, or App Store Connect IDs to a public repo. Use [EAS Secrets](https://docs.expo.dev/eas/using-variables/#secrets-on-eas-servers) to store them server-side instead, or keep your app repo private.

## First time setup

```bash
npm install
eas login        # log in to your Expo account (one-time)
npx expo start   # verify the app loads
```
