import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  setBrightness(brightness: number): void;
  getBrightness(): Promise<number>;
  resetBrightness(): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('ScreenBrightness');
