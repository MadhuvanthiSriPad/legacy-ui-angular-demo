import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { pluck, tap } from 'rxjs/operators';
import { ApiService } from '../../../core/services/api.service';
import { AuthService, User } from '../../../core/services/auth.service';

export interface UserProfile extends User {
  phone?: string;
  address?: string;
  bio?: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  emailNotifications: boolean;
  darkMode: boolean;
  language: string;
  timezone: string;
}

@Injectable()
export class UserService {
  constructor(private apiService: ApiService, private authService: AuthService) {}

  getProfile(): Observable<UserProfile> {
    return this.apiService.get<UserProfile>('/users/profile');
  }

  updateProfile(data: Partial<UserProfile>): Observable<UserProfile> {
    return this.apiService.put<UserProfile>('/users/profile', data);
  }

  // Deprecated 'pluck' usage
  getPreferences(): Observable<UserPreferences> {
    return this.apiService.get<{ preferences: UserPreferences }>('/users/preferences')
      .pipe(pluck('preferences'));
  }

  updatePreferences(prefs: Partial<UserPreferences>): Observable<UserPreferences> {
    return this.apiService.put<UserPreferences>('/users/preferences', prefs);
  }
}
