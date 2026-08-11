import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { environment } from '../../../environments/environment';
import { AuthResponse, AuthUser, ForgotPasswordRequest, LoginRequest, RegisterRequest, ResetPasswordRequest } from '../models/api';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  private readonly accessTokenSignal = signal<string | null>(this.readStorage<string>('accessToken'));
  private readonly refreshTokenSignal = signal<string | null>(this.readStorage<string>('refreshToken'));
  private readonly userSignal = signal<AuthUser | null>(this.readStorage<AuthUser>('user'));

  readonly accessToken = this.accessTokenSignal.asReadonly();
  readonly refreshToken = this.refreshTokenSignal.asReadonly();
  readonly user = this.userSignal.asReadonly();
  readonly isAuthenticated = signal<boolean>(Boolean(this.accessTokenSignal()));

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/api/v1/auth/login`, request).pipe(
      tap((response) => this.persistSession(response))
    );
  }

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/api/v1/auth/register`, request).pipe(
      tap((response) => this.persistSession(response))
    );
  }

  createGuestSession(): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/api/v1/auth/guest`, {}).pipe(
      tap((response) => this.persistSession(response))
    );
  }

  loginWithGoogle(idToken: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/api/v1/auth/external/google`, { idToken }).pipe(
      tap((response) => this.persistSession(response))
    );
  }

  loginWithFacebook(idToken: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/api/v1/auth/external/facebook`, { idToken }).pipe(
      tap((response) => this.persistSession(response))
    );
  }

  forgotPassword(request: ForgotPasswordRequest): Observable<{ message?: string }> {
    return this.http.post<{ message?: string }>(`${environment.apiUrl}/api/v1/auth/forgot-password`, request);
  }

  resetPassword(request: ResetPasswordRequest): Observable<{ message?: string }> {
    return this.http.post<{ message?: string }>(`${environment.apiUrl}/api/v1/auth/reset-password`, request);
  }

  refresh(): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/api/v1/auth/refresh`, {
      refreshToken: this.refreshTokenSignal()
    }).pipe(
      tap((response) => this.persistSession(response))
    );
  }

  revoke(): Observable<{ message?: string }> {
    return this.http.post<{ message?: string }>(`${environment.apiUrl}/api/v1/auth/revoke`, {
      refreshToken: this.refreshTokenSignal()
    }).pipe(
      tap(() => this.clearSession())
    );
  }

  logout(): void {
    this.clearSession();
  }

  isAdmin(): boolean {
    return this.userSignal()?.role?.toLowerCase() === 'admin';
  }

  private persistSession(response: AuthResponse): void {
    this.accessTokenSignal.set(response.accessToken);
    this.refreshTokenSignal.set(response.refreshToken);
    this.userSignal.set(response.user);
    this.isAuthenticated.set(true);
    sessionStorage.setItem('accessToken', response.accessToken);
    sessionStorage.setItem('refreshToken', response.refreshToken);
    localStorage.setItem('user', JSON.stringify(response.user));
  }

  clearSession(): void {
    this.accessTokenSignal.set(null);
    this.refreshTokenSignal.set(null);
    this.userSignal.set(null);
    this.isAuthenticated.set(false);
    sessionStorage.removeItem('accessToken');
    sessionStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  }

  private readStorage<T>(key: string): T | null {
    const value = sessionStorage.getItem(key) ?? localStorage.getItem(key);
    if (!value) {
      return null;
    }

    try {
      return JSON.parse(value) as T;
    } catch {
      return value as T;
    }
  }
}
