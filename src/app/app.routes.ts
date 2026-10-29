import { Routes } from '@angular/router';
import { BasketballList } from './basketball-list/basketball-list';
import { BasketballDetail } from './basketball-detail/basketball-detail';

export const routes: Routes = [
  { path: 'Basketball', component: BasketballList},
  { path: 'Basketball/:id', component: BasketballDetail}
];
