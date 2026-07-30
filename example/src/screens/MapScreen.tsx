import * as React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// The hero use case: keep the screen awake at max brightness while navigating.
import { useScreenAwake, useScreenBrightness } from '@metasora/react-native-screen-utils';

export default function MapScreen() {
  // Activate on focus, deactivate on blur (hooks handle lifecycle + OS overrides).
  useScreenAwake();
  useScreenBrightness();

  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View style={[styles.map, { marginTop: insets.top }]}>
        <Text style={styles.mapEmoji}>🗺️</Text>
        <Text style={styles.mapTitle}>Turn-by-turn navigation</Text>
        <Text style={styles.mapHint}>
          Screen stays awake at max brightness while this screen is focused.
          Navigate back to restore brightness.
        </Text>
      </View>

      <View style={styles.status}>
        <Text style={styles.statusText}>useScreenAwake() ✓</Text>
        <Text style={styles.statusText}>useScreenBrightness() ✓</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b6623',
  },
  map: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  mapEmoji: {
    fontSize: 72,
  },
  mapTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
  },
  mapHint: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    lineHeight: 20,
  },
  status: {
    padding: 16,
    gap: 6,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  statusText: {
    color: '#c6ffd6',
    fontSize: 13,
    fontWeight: '600',
  },
});
