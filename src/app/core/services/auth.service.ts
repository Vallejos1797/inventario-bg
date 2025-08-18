// src/app/core/services/auth.service.ts
import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { LoginRequest, LoginResponse } from '../../auth/interfaces/auth.interfaces';
import { RegisterRequest, RegisterResponse } from '../../auth/interfaces/user.interface';
import { environment } from '../../../enviroments/environments';
import { SKIP_AUTH } from '../../auth/interceptors/auth.interceptor';

const AUTH_URL = `${environment.urlBase}Auth`;
const TOKEN_KEY = 'token';
const ROLE_KEY  = 'role';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private platformId = inject(PLATFORM_ID);
  private authStateSubject = new BehaviorSubject<boolean>(this.hasToken());
  authState$ = this.authStateSubject.asObservable();

  constructor(private http: HttpClient) {}

  get token(): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    return localStorage.getItem(TOKEN_KEY);
  }
  set token(value: string | null) {
    if (!isPlatformBrowser(this.platformId)) return;
    if (value) localStorage.setItem(TOKEN_KEY, value);
    else localStorage.removeItem(TOKEN_KEY);
    this.authStateSubject.next(!!value);
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${AUTH_URL}/login`, credentials, {
        context: new HttpContext().set(SKIP_AUTH, true),
      })
      .pipe(
        tap(res => {
          if (res.token) {
            this.token = res.token;
            localStorage.setItem('auth_token', res.token);
          }
          if (res.usuario && res.usuario.rol) {
            localStorage.setItem(ROLE_KEY, res.usuario.rol);
          }
          if (res.usuario && res.usuario.id) {
            localStorage.setItem('user_id', res.usuario.id.toString());
          }
        })
      );
  }


  register(payload: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(`${AUTH_URL}/register`, payload, {
      context: new HttpContext().set(SKIP_AUTH, true),
    });
  }

  logout(): void {
    this.token = null;
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(ROLE_KEY);
    }
  }

  isAuthenticated(): boolean {
    return !!this.token;
  }

  getRole(): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    return localStorage.getItem(ROLE_KEY);
  }

  private hasToken(): boolean {
    if (!isPlatformBrowser(this.platformId)) return false;
    return !!localStorage.getItem(TOKEN_KEY);
  }

  // register(payload: RegisterRequest): Observable<RegisterResponse> {
  //   return this.http.post<RegisterResponse>(`${AUTH_URL}/register`, payload);
  // }

}
