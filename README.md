# Swipe That

A lightweight, on-device mobile app built with React Native, TypeScript, and Expo to help you declutter your phone's photo gallery. Swipe left to delete a photo and swipe right to keep it.

All data stays strictly on your device — no backend, no accounts, no cloud storage, and no external APIs.

## Current Stage

**Project Setup Complete** — Expo SDK 58 (TypeScript), dark-mode default theme, Android media permissions, and core native dependencies are installed and verified. Gallery loading and swipe mechanics will be implemented in the next stage.

## Project Structure

```text
SwipeThat/
├── App.tsx                 # Root entry component (GestureHandlerRootView + StatusBar + HomeScreen)
├── index.ts                # Expo root registration entrypoint
├── app.json                # Expo configuration, dark mode default, and Android media permissions
├── package.json            # Scripts and Expo SDK-compatible dependencies
├── tsconfig.json           # TypeScript strict mode configuration
├── assets/                 # App icons and static assets
└── src/
    ├── components/         # Reusable UI primitives (e.g., StatusPill)
    ├── screens/            # Application screens (e.g., HomeScreen)
    ├── services/           # Placeholder for on-device media and SQLite services
    ├── theme/              # Dark mode theme tokens (colors, spacing, radii, typography)
    └── types/              # Shared TypeScript type definitions
```

## Installed Dependencies

All native modules are installed via `npx expo install` to match Expo SDK 58:

- **`expo` (`~58.1.4`)** — Core Expo SDK and tooling.
- **`expo-media-library`** — Accesses and manages photos in the device's media library. Configured in `app.json` with `granularPermissions: ["photo"]` (requests `READ_MEDIA_IMAGES` on Android 13+, `READ_MEDIA_VISUAL_USER_SELECTED` on Android 14+, and legacy storage permissions on Android 12 and below, without requesting unnecessary video/audio or media location permissions).
- **`react-native-gesture-handler`** — Native-driven touch and swipe gesture recognition (wired at the root via `GestureHandlerRootView`).
- **`react-native-reanimated`** — Smooth, UI-thread animations for card interactions.
- **`react-native-worklets`** — Required native peer dependency for `react-native-reanimated` v4 worklet execution.
- **`expo-sqlite`** — Lightweight, local on-device SQLite database for tracking review progress without any backend.
- **`expo-status-bar`** — Cross-platform status bar styling (configured for light content on the dark background).

## Running & Verifying Locally

```bash
# Start the Expo development server
npm start

# Run on Android
npm run android

# Type-check with TypeScript
npm run typecheck

# Run Expo project health checks
npx expo-doctor
```
