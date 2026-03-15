import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.eureka.app',
  appName: 'Eureka',
  webDir: 'mobile-web',
  bundledWebRuntime: false,
  android: {
    allowMixedContent: false
  }
};

export default config;
