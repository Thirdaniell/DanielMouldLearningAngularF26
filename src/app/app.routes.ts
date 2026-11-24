import { Routes } from '@angular/router';
import { BasketballList } from './basketball-list/basketball-list';

import { editGuard } from './edit-guard';


export const routes: Routes = [
  { path: 'Basketball', component: BasketballList},
  {
    path: 'Basketball/:basketballId',
    loadComponent: () => import('./basketball-detail/basketball-detail').then(m => m.BasketballDetail)
  },
  {
    path: 'add-team',
    loadComponent: () => import('./basketball-form/basketball-form').then(m => m.BasketballForm)
  },
  { path: '', redirectTo: '/Basketball', pathMatch: 'full' },
  {
    path: 'Basketball/edit/:basketballId', canActivate: [editGuard],
    loadComponent: () => import('./basketball-form/basketball-form').then(m => m.BasketballForm)
  },
  {path: 'saved',
  loadComponent: () => import('./saved-list/saved-list').then((m) => m.SavedList)
  }
];
