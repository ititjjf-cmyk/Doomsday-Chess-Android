import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.doomsdaychess.game',
  appName: 'Doomsday Chess',
  webDir: 'dist',
  bundledWebRuntime: false,
  backgroundColor: '#05050a',
  android: {
    allowMixedContent: false,
  },
};

export default config;
