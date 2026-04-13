import type { CapacitorConfig } from '@capacitor/cli';

/**
 * App nativa Android (WebView + build en Android Studio).
 * Tras cambiar esto: `npm run android:sync`
 */
const config: CapacitorConfig = {
  appId: 'com.mannol.ruleta',
  appName: 'Ruleta Mannol',
  webDir: 'dist',
  android: {
    // Color detrás del WebView al arrancar (borde del degradé Mannol)
    backgroundColor: '#051c3c',
  },
};

export default config;
