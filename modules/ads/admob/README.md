# Ads — AdMob

Provides Google AdMob banner ads via `react-native-google-mobile-ads`.

**Note:** Requires a development build — does not work in Expo Go. Run `eas build --profile development` to get a testable build.

## Setup

1. Create an AdMob account at https://admob.google.com
2. Add your app → get App IDs for iOS and Android
3. Create ad units → get Unit IDs for banner ads
4. Replace the test App IDs in `app.json` plugins section:
   ```json
   ["react-native-google-mobile-ads", {
     "androidAppId": "ca-app-pub-xxx~xxx",
     "iosAppId": "ca-app-pub-xxx~xxx"
   }]
   ```
5. Add Unit IDs to `.env`:
   ```
   EXPO_PUBLIC_ADMOB_BANNER_UNIT_ID_IOS=ca-app-pub-xxx/xxx
   EXPO_PUBLIC_ADMOB_BANNER_UNIT_ID_ANDROID=ca-app-pub-xxx/xxx
   ```

## Usage

```tsx
import { BannerAdWrapper } from '../modules/ads/admob';

// Place at the bottom of any screen
<BannerAdWrapper />
```

## Test ad unit IDs (already active in harness-base)

- iOS banner: `ca-app-pub-3940256099942544/2934735716`
- Android banner: `ca-app-pub-3940256099942544/6300978111`

Replace these with real unit IDs before publishing.
