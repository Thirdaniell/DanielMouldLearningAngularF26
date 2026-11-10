import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { BBALL_CONFIG } from './shard/config/basketball-config';
import {provideHttpClient,withInterceptors} from '@angular/common/http';
import { loadingInterceptor } from './loading-interceptor';
import { errorInterceptor } from './error-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    /**
     * The order of these interceptors doesn't matter for my app due to
     * the loading interceptor, it always turns itself off when a request is done, even if it didn't work
     * and the error interceptor passes the error along after showing the banner.
     */
    provideHttpClient(withInterceptors([loadingInterceptor, errorInterceptor])),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    {
      provide: BBALL_CONFIG,
      useValue: {
        apiBaseUrl: 'https://www.thesportsdb.com/api/v1/json/123',
        minYearCreated: 1960,
      },
    },
  ],
};
