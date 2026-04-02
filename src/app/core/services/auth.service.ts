import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { map, tap, catchError, pluck, switchMap } from 'rxjs/operators';
import { environment } from '@env/environment';

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  avatar?: string;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
  expiresIn: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  private tokenSubject = new BehaviorSubject<string | null>(null);

  currentUser$ = this.currentUserSubject.asObservable();
  isAuthenticated$ = this.currentUser$.pipe(map(user => !!user));

  constructor(private http: HttpClient) {
    this.loadStoredAuth();
  }

  login(email: string, password: string): Observable<User> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, { email, password })
      .pipe(
        tap(response => {
          localStorage.setItem('auth_token', response.token);
          localStorage.setItem('refresh_token', response.refreshToken);
          this.tokenSubject.next(response.token);
        }),
        // Using deprecated 'pluck' — should be map(res => res.user)
        pluck('user'),
        tap(user => this.currentUserSubject.next(user)),
        catchError(error => {
          console.error('Login failed:', error);
          return throwError(error);
        })
      );
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
    this.currentUserSubject.next(null);
    this.tokenSubject.next(null);
  }

  refreshToken(): Observable<string> {
    const refreshToken = localStorage.getItem('refresh_token');
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/refresh`, { refreshToken })
      .pipe(
        // Using deprecated 'pluck' — should be map(res => res.token)
        pluck('token'),
        tap(token => {
          localStorage.setItem('auth_token', token);
          this.tokenSubject.next(token);
        }),
        catchError(error => {
          this.logout();
          return throwError(error);
        })
      );
  }

  getToken(): string | null {
    return this.tokenSubject.getValue();
  }

  isAuthenticated(): boolean {
    return !!this.tokenSubject.getValue();
  }

  private loadStoredAuth(): void {
    const token = localStorage.getItem('auth_token');
    if (token) {
      this.tokenSubject.next(token);
      this.http.get<User>(`${environment.apiUrl}/auth/me`)
        .pipe(
          catchError(error => {
            this.logout();
            return throwError(error);
          })
        )
        .subscribe(user => this.currentUserSubject.next(user));
    }
  }
}
