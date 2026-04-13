import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const expectedRoles = route.data['roles'] as string[];
  const currentRole = authService.getUserRole();

  if (currentRole && expectedRoles.includes(currentRole)) {
    return true;
  }

  return router.createUrlTree(['/']);
};