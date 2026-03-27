import { HttpInterceptorFn } from '@angular/common/http';

export const localeInterceptor: HttpInterceptorFn = (req, next) => {
  const lang = localStorage.getItem('appLang') ?? 'en';
  const accept = lang === 'ar' ? 'ar,en;q=0.9' : 'en,ar;q=0.6';
  return next(req.clone({ setHeaders: { 'Accept-Language': accept } }));
};
