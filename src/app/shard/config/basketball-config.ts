import { InjectionToken } from '@angular/core';

export interface BasketballConfig {
  apiBaseUrl: string;
  minYearCreated: number;
}

export const BBALL_CONFIG = new InjectionToken<BasketballConfig>('app.config');
