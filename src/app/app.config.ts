import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { BBALL_CONFIG } from './shard/config/basketball-config';
import { MockBasketball } from './services/MockBasketballService';
import { Basketball } from './services/basketball';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    {
      provide: BBALL_CONFIG,
      useValue: {
        apiBaseUrl: 'https://www.thesportsdb.com/api/v1/json/123',
        minYearCreated: 1960,
      },
    },
    { provide: Basketball, useClass: MockBasketball },
  ],
};
