import { Routes } from '@angular/router';
import { BasketballList } from './basketball-list/basketball-list';
import { BasketballDetail } from './basketball-detail/basketball-detail';
import { BasketballForm } from './basketball-form/basketball-form';

export const routes: Routes = [
  { path: 'Basketball', component: BasketballList },
  { path: 'Basketball/:basketballId', component: BasketballDetail },
  { path: 'add-team', component: BasketballForm },
  { path: '', redirectTo: '/Basketball', pathMatch: 'full' },
  { path: 'Basketball/edit/:basketballId', component: BasketballForm },
];
