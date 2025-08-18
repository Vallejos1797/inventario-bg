import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  CanActivateChild,
  Router,
  RouterStateSnapshot
} from '@angular/router';
import { AuthService } from '../core/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanActivateChild {

  constructor(private authService: AuthService, private router: Router) {}

  canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.check(childRoute, state.url);
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.check(route, state.url);
  }

  private check(route: ActivatedRouteSnapshot, url: string): boolean {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: url } });
      return false;
    }

    // ✅ Si la ruta requiere rol
    const requiredRole = route.data?.['role'] as string | undefined;
    if (requiredRole && this.authService.getRole() !== requiredRole) {
      // Redirigir a acceso denegado o a home
      this.router.navigate(['/main/products']);
      return false;
    }

    return true;
  }
}
