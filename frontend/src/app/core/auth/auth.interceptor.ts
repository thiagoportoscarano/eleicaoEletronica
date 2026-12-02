import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ApiConfigService } from '../config/api.config';
import { AuthService } from './auth.service';

/** Anexa "Authorization: Bearer <token>" em toda chamada para a nossa API. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  const ehNossaApi = req.url.startsWith(inject(ApiConfigService).baseUrl());

  if (!token || !ehNossaApi) return next(req);

  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
