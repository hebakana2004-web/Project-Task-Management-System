import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import { provideRouter } from '@angular/router';

import {
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';

import { routes } from './app.routes';

import { authInterceptor } from './interceptors/auth-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [

    // Handles global application errors
    provideBrowserGlobalErrorListeners(),

    // Registers Angular routes
    provideRouter(routes),

    // Registers HttpClient and JWT Interceptor
    provideHttpClient(
      withInterceptors([authInterceptor])
    )
  ]
};