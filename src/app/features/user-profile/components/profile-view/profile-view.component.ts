import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { UserService, UserProfile } from '../../services/user.service';

@Component({
  selector: 'app-profile-view',
  template: `
    <div *ngIf="profile$ | async as profile" class="profile-container">
      <mat-card>
        <mat-card-header>
          <mat-icon mat-card-avatar>account_circle</mat-icon>
          <mat-card-title>{{ profile.name }}</mat-card-title>
          <mat-card-subtitle>{{ profile.email }} &middot; {{ profile.role }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <mat-list>
            <mat-list-item><mat-icon matListIcon>phone</mat-icon><span>{{ profile.phone || 'Not set' }}</span></mat-list-item>
            <mat-list-item><mat-icon matListIcon>location_on</mat-icon><span>{{ profile.address || 'Not set' }}</span></mat-list-item>
            <mat-list-item><mat-icon matListIcon>info</mat-icon><span>{{ profile.bio || 'No bio' }}</span></mat-list-item>
          </mat-list>

          <mat-expansion-panel class="prefs-panel">
            <mat-expansion-panel-header><mat-panel-title>Preferences</mat-panel-title></mat-expansion-panel-header>
            <mat-list>
              <mat-list-item>Email Notifications: {{ profile.preferences.emailNotifications ? 'On' : 'Off' }}</mat-list-item>
              <mat-list-item>Dark Mode: {{ profile.preferences.darkMode ? 'On' : 'Off' }}</mat-list-item>
              <mat-list-item>Language: {{ profile.preferences.language }}</mat-list-item>
              <mat-list-item>Timezone: {{ profile.preferences.timezone }}</mat-list-item>
            </mat-list>
          </mat-expansion-panel>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" routerLink="edit"><mat-icon>edit</mat-icon> Edit Profile</button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`.profile-container { max-width: 600px; } .prefs-panel { margin-top: 16px; }`]
})
export class ProfileViewComponent implements OnInit {
  profile$: Observable<UserProfile>;
  constructor(private userService: UserService) {}
  ngOnInit(): void { this.profile$ = this.userService.getProfile(); }
}
