import NativeScreenBrightness from './NativeScreenBrightness';

/**
 * Set the screen brightness.
 * @param brightness - Value between 0.0 (dim) and 1.0 (max brightness).
 */
export function setBrightness(brightness: number): void {
  NativeScreenBrightness.setBrightness(brightness);
}

/**
 * Get the current screen brightness.
 * @returns Promise resolving to a value between 0.0 and 1.0.
 *          Android may return -1.0 to indicate system default.
 */
export function getBrightness(): Promise<number> {
  return NativeScreenBrightness.getBrightness();
}

/**
 * Reset screen brightness to the system default.
 */
export function resetBrightness(): void {
  NativeScreenBrightness.resetBrightness();
}
