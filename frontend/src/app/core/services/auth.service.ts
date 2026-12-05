import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, of, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, RolUsuario, Usuario } from '../models';

const TOKEN_KEY = 'cdu_token';
const USER_KEY = 'cdu_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly api = `${environment.apiBaseUrl}/api/auth`;

  readonly currentUser = signal<Usuario | null>(this.readStoredUser());

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  hasRole(role: RolUsuario): boolean {
    return this.currentUser()?.rol === role;
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.api}/login`, credentials).pipe(
      tap((res) => this.persistSession(res)),
    );
  }

  fetchMe(): Observable<Usuario | null> {
    if (!this.isAuthenticated()) {
      return of(null);
    }
    return this.http.get<Usuario>(`${this.api}/me`).pipe(
      tap((user) => {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        this.currentUser.set(user);
      }),
      catchError(() => {
        this.clearSession();
        return of(null);
      }),
    );
  }

  logout(): void {
    this.clearSession();
    void this.router.navigate(['/login']);
  }

  redirectForRole(rol: RolUsuario): void {
    const target = rol === 'ADMINISTRADOR' ? '/admin' : '/vendedor';
    void this.router.navigate([target]);
  }

  ensureUserLoaded(): Observable<boolean> {
    if (this.currentUser()) {
      return of(true);
    }
    return this.fetchMe().pipe(map((u) => !!u));
  }

  private persistSession(res: LoginResponse): void {
    localStorage.setItem(TOKEN_KEY, res.token);
    localStorage.setItem(USER_KEY, JSON.stringify(res.user));
    this.currentUser.set(res.user);
  }

  private clearSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.currentUser.set(null);
  }

  private readStoredUser(): Usuario | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as Usuario;
    } catch {
      return null;
    }
  }
}