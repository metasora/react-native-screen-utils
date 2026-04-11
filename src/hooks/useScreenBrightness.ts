import { useCallback, useRef } from 'react';
import { AppState } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import * as ScreenBrightness from '../ScreenBrightness';

const MAX_BRIGHTNESS = 1.0;
const SYSTEM_BRIGHTNESS = -1;

/**
 * Hook to set screen brightness to maximum while the screen is focused.
 * Saves the previous brightness level and restores it on blur.
 * Re-applies max brightness when the app returns to foreground.
 * Periodically re-applies to combat OS auto-brightness overrides.
 */
export function useScreenBrightness(): void {
  const previousBrightness = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useFocusEffect(
    useCallback(() => {
      const applyMaxBrightness = async () => {
        // Save current brightness before changing (only once per focus cycle)
        if (previousBrightness.current === null) {
          try {
            previousBrightness.current = await ScreenBrightness.getBrightness();
          } catch {
            previousBrightness.current = 0.5;
          }
        }
        ScreenBrightness.setBrightness(MAX_BRIGHTNESS);
      };

      applyMaxBrightness();

      // Re-apply periodically to combat Auto-Brightness overrides
      intervalRef.current = setInterval(() => {
        ScreenBrightness.setBrightness(MAX_BRIGHTNESS);
      }, 5000);

      // Re-apply when app returns to foreground
      const subscription = AppState.addEventListener('change', nextAppState => {
        if (nextAppState === 'active') {
          applyMaxBrightness();
        }
      });

      return () => {
        // Stop periodic re-apply
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }

        // Restore previous brightness
        if (previousBrightness.current !== null) {
          if (previousBrightness.current === SYSTEM_BRIGHTNESS) {
            ScreenBrightness.resetBrightness();
          } else {
            ScreenBrightness.setBrightness(previousBrightness.current);
          }
        } else {
          ScreenBrightness.resetBrightness();
        }

        previousBrightness.current = null;
        subscription.remove();
      };
    }, []),
  );
}
