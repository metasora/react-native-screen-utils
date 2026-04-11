# @metasora/react-native-screen-utils

Screen awake and brightness control modules for React Native navigation and maps.

## Features

- **ScreenAwake** — Prevent the screen from dimming or locking (keep-awake)
- **ScreenBrightness** — Set, get, and reset screen brightness
- **React Hooks** — `useScreenAwake` and `useScreenBrightness` for automatic lifecycle management with React Navigation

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

No additional steps needed — autolinking handles it.

## Usage

### Low-level Modules

```typescript
import { activate, deactivate } from '@metasora/react-native-screen-utils';
import { setBrightness, getBrightness, resetBrightness } from '@metasora/react-native-screen-utils';

// Keep screen awake
activate();
deactivate();

// Control brightness (0.0 - 1.0)
setBrightness(1.0);
const brightness = await getBrightness();
resetBrightness(); // Reset to system default
```

### React Navigation Hooks

The hooks automatically activate on screen focus and deactivate on blur.

```typescript
import { useScreenAwake, useScreenBrightness } from '@metasora/react-native-screen-utils';

function NavigationScreen() {
  // Keeps screen awake while this screen is focused
  useScreenAwake();

  // Sets brightness to max while this screen is focused,
  // restores previous brightness on blur
  useScreenBrightness();

  return <MapView />;
}
```

> **Note:** Hooks require `@react-navigation/native` as a peer dependency.

## API Reference

### ScreenAwake

| Function | Description |
|----------|-------------|
| `activate()` | Prevent screen from sleeping |
| `deactivate()` | Allow screen to sleep normally |

### ScreenBrightness

| Function | Description |
|----------|-------------|
| `setBrightness(value: number)` | Set brightness (0.0 - 1.0) |
| `getBrightness(): Promise<number>` | Get current brightness. Android returns -1 for system default |
| `resetBrightness()` | Reset to system default brightness |

### Hooks

| Hook | Description |
|------|-------------|
| `useScreenAwake()` | Keeps screen awake while screen is focused. Re-activates on app foreground |
| `useScreenBrightness()` | Sets max brightness while focused. Saves and restores previous brightness on blur |

## Requirements

- React Native 0.71+
- iOS 15.1+
- Android API 24+

## License

MIT
