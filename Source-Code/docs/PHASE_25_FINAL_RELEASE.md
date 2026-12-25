# Phase 25 — Final Release and Deployment

## Release Identity
- **Application Name**: Gramvia
- **Tagline**: Your Village. Your Rights. Your Digital Guide.
- **Package / Application ID**: `com.gramvia.app`
- **Version**: `1.0.0` (Android `versionCode: 1`)
- **Platform**: Android (Expo SDK 58 / React Native 0.89 / TypeScript strict)
- **Initial Geographic Focus**: Tamil Nadu, India

## Integrated Product Advantages
1. **Smart Citizen Dashboard**: Personalized `SmartRecommendationsCard` on `HomeScreen` generated privately on-device from recent guides, checklist progress, and saved drafts.
2. **Application Readiness Score**: Interactive document readiness wizard (`/readiness`).
3. **Information Freshness**: 90-day source verification & expiry warning system across the 15-topic Panchayat Knowledge DB.
4. **Village Development Transparency**: Simplified official public transparency portal links and Gram Sabha companion (`/development`).
5. **Duplicate Complaint Detection**: Private on-device Jaccard token-overlap detector (`src/utils/duplicateComplaintDetector.ts`) integrated into `ReportIssuesScreen` to warn citizens about similar local drafts without sending data externally.
6. **Family Assistance**: Family Assistance Mode & separate family member profiles (`/offline-family`).
7. **Digital Seva Learning**: Tutorials for UMANG, TN e-Sevai, DigiLocker, MyGov, and CPGRAMS plus offline modules and quizzes (`/academy`).
8. **Citizen Feedback**: Privacy-first `CitizenFeedbackCard` inside `ProfileScreen` connected locally to the Admin Dashboard feedback queue (`/admin`).
9. **Smart Recommendations**: Contextual next-step guidance (`src/utils/recommendations.ts`).
10. **Privacy-First Architecture**: Guest access for essential guides, zero Aadhaar/OTP/banking storage, `expo-secure-store` guards, and HTTPS-only official references.

## Production Build & Android APK Configuration
- Added `Source-Code/eas.json` with `development`, `preview` (`buildType: "apk"`), and `production` (`buildType: "app-bundle"`) build profiles.
- Verified `Source-Code/app.json` release metadata (`com.gramvia.app`, `version: "1.0.0"`, `versionCode: 1`, runtime-only camera/gallery/location permissions, splash screen, adaptive icon).

### Generating the Signed Android APK
> **Build Environment Status**: This workstation has Java JRE 17 installed, but `eas-cli`, `ANDROID_HOME`, and Gradle are **not** installed/configured locally, and the Expo managed project has no prebuilt `android/` directory. Therefore, no APK binary was generated or fabricated in this environment.

To generate the installable Android APK from `Source-Code/`:
1. **Recommended — EAS Cloud Build (produces signed APK)**:
   ```bash
   cd Source-Code
   npx eas-cli login
   npx eas-cli build -p android --profile preview
   ```
2. **Alternative — Local Android Studio / Gradle Build** (requires Android SDK, JDK 17, and `ANDROID_HOME`):
   ```bash
   cd Source-Code
   npx expo prebuild --platform android
   cd android && ./gradlew assembleRelease
   ```
   Output APK: `android/app/build/outputs/apk/release/app-release.apk`
