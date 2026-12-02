import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'br.com.eleicaoeletronica.app',
  appName: 'Eleição Eletrônica',
  webDir: 'www',
  server: {
    // O app é servido como http://localhost dentro do celular.
    // Com 'https' (padrão), as chamadas para http://IP-DO-PC:8000 seriam bloqueadas
    // como "mixed content". Por isso usamos 'http' + cleartext.
    androidScheme: 'http',
    cleartext: true,
  },
  android: {
    allowMixedContent: true,
  },
};

export default config;
