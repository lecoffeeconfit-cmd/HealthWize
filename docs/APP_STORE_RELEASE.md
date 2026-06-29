# HealthWize App Store Release Checklist

HealthWize can build as an Expo app, but it should not be submitted as a real health product until the items below are complete.

## Current Release Commands

- `npm run typecheck`
- `npm run release:check`
- `npx eas build --platform ios --profile production`
- `npx eas build --platform android --profile production`

## Required Before Public Submission

- Replace local preview auth with production authentication, session persistence, password reset, and verified account deletion.
- Publish a privacy policy URL and support URL, then add both to App Store Connect and Google Play Console.
- Have a qualified medical/legal reviewer approve all wellness, nutrition, supplement, and risk language.
- Replace simulated research summaries with traceable citations, retrieval dates, and source links if claims remain in the product.
- Add a safety escalation path for urgent symptoms and clear instructions that the app is not emergency care.
- Confirm the native IDs in `app.json`: `com.healthwize.app` for iOS and Android.
- Generate final app icon, splash, screenshots, preview video, age rating, data safety form, and app privacy nutrition labels.
- Test production builds on physical iPhone, iPad, and Android devices.

## Submission Risk Notes

- Health guidance is sensitive. Avoid claiming to prevent, diagnose, treat, or cure disease unless you have the regulatory, clinical, and evidence process to support it.
- If HealthWize stores health details on a server, treat it as sensitive data: encryption, retention policy, export/delete requests, incident response, and access controls are required.
- Apple Sign In is usually required if other third-party sign-in providers are offered on iOS.
