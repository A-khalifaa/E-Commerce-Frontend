import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

export const adminGuard: CanActivateFn = (route, state) => {
  const _authService = inject(AuthService);
  const _router = inject(Router);

  if (_authService.isLoggedInWithRole('admin')) {
    return true;
  }
  // Use UrlTree so the router cancels the guarded navigation cleanly (avoids blank outlet on reload).
  return _router.createUrlTree(['auth', 'login'], {
    queryParams: { returnUrl: state.url },
  });
};
