import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { map } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { RolUsuario } from '../models';

export const roleGuard = (roles: RolUsuario[]): CanActivateFn => {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    return auth.ensureUserLoaded().pipe(
      map((ok) => {
        if (!ok) {
          return router.createUrlTree(['/login']);
        }
        const user = auth.currentUser();
        if (user && roles.includes(user.rol)) {
          return true;
        }
        const fallback = user?.rol === 'ADMINISTRADOR' ? '/admin' : '/vendedor';
        return router.createUrlTree([fallback]);
      }),
    );
  };
};