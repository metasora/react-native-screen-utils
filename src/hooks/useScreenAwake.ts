import { useCallback, useRef } from 'react';
import { AppState } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import * as ScreenAwake from '../ScreenAwake';

/**
 * Hook to keep the screen awake while the screen is focused.
 * Activates on focus, re-activates on AppState changes back to active,
 * and periodically re-applies to prevent iOS from resetting the idle timer.
 * Deactivates on blur.
 */
export function useScreenAwake(): void {
  const isActiveRef = useRef(true);

  useFocusEffect(
    useCallback(() => {
      isActiveRef.current = true;

      const activate = () => {
        if (!isActiveRef.current) return;
        ScreenAwake.activate();
      };

      // Activate on mount
      activate();

      // Re-activate on ANY AppState change to active
      const subscription = AppState.addEventListener('change', nextAppState => {
        if (nextAppState === 'active') {
          activate();
        }
      });

      // Periodic re-apply every 30s to combat iOS resetting idle timer
      const intervalId = setInterval(activate, 30000);

      // Deactivate on blur/unmount
      return () => {
        isActiveRef.current = false;
        ScreenAwake.deactivate();
        subscription.remove();
        clearInterval(intervalId);
      };
    }, []),
  );
}
