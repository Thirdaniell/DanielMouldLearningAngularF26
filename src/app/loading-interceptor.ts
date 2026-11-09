import { HttpInterceptorFn } from '@angular/common/http';
import { finalize } from 'rxjs';
import { Loading } from './services/loading';
import { inject } from '@angular/core';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loading = inject(Loading);
  loading.start();
  return next(req).pipe(finalize(() => loading.stop()));
};
