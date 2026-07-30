# @metasora/react-native-screen-utils

[![npm version](https://img.shields.io/npm/v/@metasora/react-native-screen-utils.svg)](https://www.npmjs.com/package/@metasora/react-native-screen-utils)
[![CI](https://github.com/metasora/react-native-screen-utils/actions/workflows/ci.yml/badge.svg)](https://github.com/metasora/react-native-screen-utils/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/@metasora/react-native-screen-utils.svg)](https://github.com/metasora/react-native-screen-utils/blob/main/LICENSE)
[![platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-lightgrey.svg)](https://github.com/metasora/react-native-screen-utils)

Screen awake and brightness control for React Native, with React Navigation hooks out of the box.

Built by [Metasora](https://github.com/metasora) · [metasora.com](https://metasora.com)

## Use Cases

### Navigation & Maps

When building navigation or map screens in React Native, users often need the screen to stay fully visible at maximum brightness — for example, following turn-by-turn directions while driving. This package handles that automatically:

- **Keep the screen awake** so it doesn't lock while the user is navigating
- **Maximize brightness** while the navigation screen is active, then **restore the previous brightness** when the user leaves

Just drop in the hooks and your navigation screen handles the rest.

### QR Code & Barcode Scanning

Bright screens scan faster. When users open a scanner screen, maximize brightness so the camera can read codes even in low-light environments — then restore their preferred brightness when they're done.

### Media & Video Playback

Prevent the screen from locking during video playback, live streams, or video calls without requiring users to manually adjust their device's auto-lock settings.

## Features

- **ScreenAwake** — Prevent the screen from dimming or locking
- **ScreenBrightness** — Set, get, and reset screen brightness
- **React Navigation Hooks** — `useScreenAwake` and `useScreenBrightness` for automatic lifecycle management
- **Bridge Compatible** — Works with both Old and New Architecture via RN interop layer
- **Zero Config** — Autolinking on both platforms, no native setup required

## Installation

```bash
# npm
npm install @metasora/react-native-screen-utils

# yarn
yarn add @metasora/react-native-screen-utils

# pnpm
pnpm add @metasora/react-native-screen-utils

# bun
bun add @metasora/react-native-screen-utils
```

### iOS

```bash
cd ios && pod install
```

### Android

No additional steps — autolinking handles everything.

## Usage

### Screen Awake

```typescript
import { ScreenAwake } from '@metasora/react-native-screen-utils';

ScreenAwake.activate();
ScreenAwake.deactivate();
```

### Screen Brightness

```typescript
import { ScreenBrightness } from '@metasora/react-native-screen-utils';

await ScreenBrightness.setBrightness(1.0);    // Max brightness
const level = await ScreenBrightness.getBrightness();
ScreenBrightness.resetBrightness();            // Restore system default
```

### React Navigation Hooks

Hooks activate on screen focus and clean up on blur automatically.

```typescript
import { useScreenAwake, useScreenBrightness } from '@metasora/react-native-screen-utils';

function MapScreen() {
  useScreenAwake();         // Keep screen on while viewing
  useScreenBrightness();    // Max brightness while focused, restores on blur

  return <MapView />;
}
```

> **Note:** Hooks require `@react-navigation/native` as a peer dependency.

## API Reference

### ScreenAwake

| Method | Description |
|--------|-------------|
| `activate()` | Prevent the screen from sleeping |
| `deactivate()` | Allow the screen to sleep normally |

### ScreenBrightness

| Method | Description |
|--------|-------------|
| `setBrightness(value)` | Set brightness level (`0.0` – `1.0`) |
| `getBrightness()` | Get current brightness. Android returns `-1` for system default |
| `resetBrightness()` | Reset to system default brightness |

### Hooks

| Hook | Description |
|------|-------------|
| `useScreenAwake()` | Keeps screen awake while the screen is focused. Re-activates on app foreground |
| `useScreenBrightness()` | Sets max brightness while focused. Saves and restores previous brightness on blur |

## Requirements

- React Native 0.71+
- iOS 15.1+
- Android API 24+

## Example App

A runnable demo lives under [`example/`](./example). It shows both use cases from this README:

- **Navigation / Map** — `useScreenAwake()` + `useScreenBrightness()` on a focused screen
- **QR / Barcode Scanner** — imperative `activate`/`deactivate` + brightness control

See [`example/README.md`](./example/README.md) for run steps.

## Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

## License

MIT © [Metasora](https://github.com/metasora)
