# Auth Modules

Choose one auth module per app. Multiple auth modules can be combined if the app needs several sign-in methods.

## Wiring an auth module

1. Copy the required env vars from the module's README into your `.env`
2. Import the module's component where you need the sign-in button
3. Handle the returned user object in your app state
