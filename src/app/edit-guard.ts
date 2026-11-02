import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { EditLock } from './services/edit-lock';

export const editGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const lock = inject(EditLock);
  return lock.guardEnabled() ? router.createUrlTree(['/Basketball']) : true;
};
