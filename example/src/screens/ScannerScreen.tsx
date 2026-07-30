import * as React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Imperative API: manual control for scanner-style flows.
import {
  activate,
  deactivate,
  getBrightness,
  resetBrightness,
  setBrightness,
} from '@metasora/react-native-screen-utils';

export default function ScannerScreen() {
  const insets = useSafeAreaInsets();
  const [awake, setAwake] = React.useState(false);
  const [brightness, setBrightnessState] = React.useState<number | null>(null);
  const [boost, setBoost] = React.useState(false);

  const refreshBrightness = React.useCallback(async () => {
    try {
      setBrightnessState(await getBrightness());
    } catch {
      setBrightnessState(null);
    }
  }, []);

  React.useEffect(() => {
    refreshBrightness();
  }, [refreshBrightness]);

  const toggleAwake = () => {
    if (awake) {
      deactivate();
      setAwake(false);
    } else {
      activate();
      setAwake(true);
    }
  };

  const toggleBoost = () => {
    if (boost) {
      resetBrightness();
      setBoost(false);
    } else {
      setBrightness(1.0);
      setBoost(true);
    }
    refreshBrightness();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
      <View style={styles.scanner}>
        <Text style={styles.scannerEmoji}>📷</Text>
        <Text style={styles.scannerText}>Scanner preview area</Text>
      </View>

      <View style={styles.panel}>
        <Readout label="Screen awake" value={awake ? 'ON' : 'OFF'} />
        <Readout label="Brightness" value={brightness?.toFixed(2) ?? '—'} />
        <Readout label="Brightness boost" value={boost ? 'MAX (1.0)' : 'system'} />

        <View style={styles.actions}>
          <Button label={awake ? 'Deactivate awake' : 'Activate awake'} onPress={toggleAwake} />
          <Button label={boost ? 'Reset brightness' : 'Max brightness'} onPress={toggleBoost} />
          <Button label="Refresh brightness" onPress={refreshBrightness} />
        </View>
      </View>
    </View>
  );
}

function Readout({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.readout}>
      <Text style={styles.readoutLabel}>{label}</Text>
      <Text style={styles.readoutValue}>{value}</Text>
    </View>
  );
}

function Button({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.buttonLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scanner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111',
    marginHorizontal: 16,
    borderRadius: 16,
    gap: 12,
  },
  scannerEmoji: {
    fontSize: 64,
  },
  scannerText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
  },
  panel: {
    padding: 16,
    gap: 10,
  },
  readout: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#eee',
  },
  readoutLabel: {
    fontSize: 14,
    color: '#555',
  },
  readoutValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  actions: {
    marginTop: 8,
    gap: 10,
  },
  button: {
    backgroundColor: '#111',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonLabel: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});
