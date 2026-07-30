import * as React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const DEMOS: ReadonlyArray<{
  route: keyof RootStackParamList;
  title: string;
  subtitle: string;
}> = [
  {
    route: 'Map',
    title: 'Navigation / Map',
    subtitle:
      'useScreenAwake() + useScreenBrightness() — screen stays awake at max brightness while focused.',
  },
  {
    route: 'Scanner',
    title: 'QR / Barcode Scanner',
    subtitle: 'Imperative activate/deactivate + brightness control for scanning.',
  },
];

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>@metasora/react-native-screen-utils</Text>
      <Text style={styles.subheading}>
        Tap a demo. Each screen showcases a real use case from the README.
      </Text>

      <View style={styles.list}>
        {DEMOS.map((demo) => (
          <TouchableOpacity
            key={demo.route}
            style={styles.card}
            onPress={() => navigation.navigate(demo.route)}
          >
            <Text style={styles.cardTitle}>{demo.title}</Text>
            <Text style={styles.cardSubtitle}>{demo.subtitle}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
  },
  subheading: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  list: {
    gap: 12,
  },
  card: {
    backgroundColor: '#f7f7f9',
    borderRadius: 12,
    padding: 16,
    gap: 6,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e2e2e6',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
});
