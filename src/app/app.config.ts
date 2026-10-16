import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { BBALL_CONFIG } from './shard/config/basketball-config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: BBALL_CONFIG,
      useValue: {
        apiBaseUrl: 'https://nba.example.com/api',
        minYearCreated: 1960,
      },
    },
  ],
};
