import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';

import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import {provideHttpClient, withFetch, withInterceptors} from '@angular/common/http';
import { authInterceptor } from './auth/interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),

    provideRouter(routes),

    provideClientHydration(),

    provideHttpClient(),

    provideAnimationsAsync(),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideHttpClient(withFetch()),
    providePrimeNG({
      theme: {
        preset: Aura,
         options: {
            darkModeSelector: false || 'none'
        }
      }
    })
  ]
};
