# Example App

A runnable React Native app demonstrating [`@metasora/react-native-screen-utils`](https://www.npmjs.com/package/@metasora/react-native-screen-utils).

## What it shows

| Screen | Use case | API used |
|--------|----------|----------|
| **Map / Navigation** | Keep screen awake at max brightness while navigating | `useScreenAwake()`, `useScreenBrightness()` |
| **Scanner** | Manual control for QR/barcode scanning | `activate()`, `deactivate()`, `setBrightness()`, `getBrightness()`, `resetBrightness()` |

## Run

This folder ships the JS + config but not the native `ios/` / `android/` project folders. Scaffold them once with the React Native Community CLI, then overlay these files:

```bash
# 1. Scaffold a fresh app next to this folder
npx @react-native-community/cli@latest init ScreenUtilsExample --version 0.86.2

# 2. Copy these files into the generated project
cp example/App.tsx example/index.js ScreenUtilsExample/
cp -R example/src ScreenUtilsExample/
cp example/metro.config.js example/tsconfig.json example/babel.config.js example/react-native.config.js ScreenUtilsExample/
# merge example/package.json deps into ScreenUtilsExample/package.json

# 3. Install + run
cd ScreenUtilsExample
bun install
cd ios && pod install && cd ..
bun run ios          # or: bun run android
```

> Prefer Expo? Drop the screens under `src/` into an `npx create-expo-app` project and install the library — the JS works in Expo Go's bare modules path.

### Quick check without native folders

```bash
cd example && bun install && bun run typescript   # type-checks the screens
```

The library is wired via `"@metasora/react-native-screen-utils": "file:.."`, so any edit to `../src` is reflected live (Metro watches the parent folder).

## Structure

```
example/
├── App.tsx                # React Navigation setup
├── metro.config.js        # Watches ../src for live library edits
├── src/
│   └── screens/
│       ├── HomeScreen.tsx     # Demo launcher
│       ├── MapScreen.tsx      # Hooks (navigation use case)
│       └── ScannerScreen.tsx  # Imperative API (scanner use case)
└── tsconfig.json
```
