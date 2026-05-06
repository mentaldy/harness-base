# Auth — Kakao

Provides Kakao OAuth login via `expo-auth-session`. No native SDK required.

## Setup

1. Go to https://developers.kakao.com
2. Create an application → get your REST API Key
3. In the Kakao console: Kakao Login → Activate → add Redirect URI:
   ```
   https://auth.expo.io/@YOUR_EXPO_USERNAME/YOUR_APP_SLUG
   ```
4. Add to your `.env`:
   ```
   EXPO_PUBLIC_KAKAO_REST_API_KEY=your_rest_api_key_here
   ```

## Usage

```tsx
import { KakaoAuthButton } from '../modules/auth/kakao';

<KakaoAuthButton onSuccess={(user) => console.log(user)} />
```

## What you get back

```ts
{
  id: string;          // Kakao user ID
  email: string | null;
  nickname: string | null;
  profileImage: string | null;
}
```
