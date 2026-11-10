import { HttpInterceptorFn } from '@angular/common/http';
import {HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { ErrorService } from './services/error';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const errorService = inject(ErrorService);
  return next(req).pipe(
  catchError((err: HttpErrorResponse) => {
    let msg = 'Sorry, that request failed.'

    if (err.status === 0) {
      msg = 'page is blocked';
    } else if (err.status === 404) {
      msg = 'page not found';
    } else  if (err.status >= 500) {
      msg = 'There is a problem with the server';
    }

    errorService.show(msg);
    return throwError(() => err);
  }),
  );

};
