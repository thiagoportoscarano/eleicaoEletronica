import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners, provideZoneChangeDetection,
} from '@angular/core';
import { PreloadAllModules, RouteReuseStrategy, provideRouter, withPreloading } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { routes } from './app.routes';
import { ApiConfigService } from './core/config/api.config';
import { authInterceptor } from './core/auth/auth.interceptor';
import { AuthService } from './core/auth/auth.service';
import { errorInterceptor } from './core/auth/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular({ mode: 'md' }),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    // A ordem importa: o auth põe o token, o error trata a resposta.
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
    // Antes da primeira tela: carrega a URL da API salva e a sessão do usuário.
    // (inject() precisa vir antes de qualquer await)
    provideAppInitializer(async () => {
      const api = inject(ApiConfigService);
      const auth = inject(AuthService);
      await api.carregar();
      await auth.restaurarSessao();
    }),
  ],
};
