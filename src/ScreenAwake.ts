import NativeScreenAwake from './NativeScreenAwake';

/**
 * Keep the screen awake (prevent idle timer from dimming/locking the screen).
 */
export function activate(): void {
  NativeScreenAwake.activate();
}

/**
 * Allow the screen to sleep normally.
 */
export function deactivate(): void {
  NativeScreenAwake.deactivate();
}
