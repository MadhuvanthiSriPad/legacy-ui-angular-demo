import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { UserService, UserProfile } from '../../services/user.service';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-profile-edit',
  template: `
    <mat-card class="edit-card">
      <mat-card-header><mat-card-title>Edit Profile</mat-card-title></mat-card-header>
      <mat-card-content>
        <form [formGroup]="profileForm" (ngSubmit)="onSubmit()">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Name</mat-label>
            <input matInput formControlName="name">
            <mat-error *ngIf="profileForm.get('name').hasError('required')">Name is required</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Email</mat-label>
            <input matInput formControlName="email" type="email">
            <mat-error *ngIf="profileForm.get('email').hasError('email')">Invalid email</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Phone</mat-label>
            <input matInput formControlName="phone">
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Address</mat-label>
            <textarea matInput formControlName="address" rows="3"></textarea>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Bio</mat-label>
            <textarea matInput formControlName="bio" rows="4" maxlength="500"></textarea>
            <mat-hint align="end">{{ profileForm.get('bio').value?.length || 0 }}/500</mat-hint>
          </mat-form-field>

          <h3>Preferences</h3>
          <div formGroupName="preferences">
            <mat-form-field appearance="outline">
              <mat-label>Language</mat-label>
              <mat-select formControlName="language">
                <mat-option value="en">English</mat-option>
                <mat-option value="es">Spanish</mat-option>
                <mat-option value="fr">French</mat-option>
                <mat-option value="de">German</mat-option>
                <mat-option value="hi">Hindi</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Timezone</mat-label>
              <mat-select formControlName="timezone">
                <mat-option value="UTC">UTC</mat-option>
                <mat-option value="America/New_York">Eastern Time</mat-option>
                <mat-option value="America/Chicago">Central Time</mat-option>
                <mat-option value="America/Los_Angeles">Pacific Time</mat-option>
                <mat-option value="Asia/Kolkata">India Standard Time</mat-option>
                <mat-option value="Europe/London">GMT</mat-option>
              </mat-select>
            </mat-form-field>
          </div>

          <div class="form-actions">
            <button mat-raised-button color="primary" type="submit" [disabled]="profileForm.invalid || isSaving">
              <mat-icon>save</mat-icon> Save
            </button>
            <button mat-stroked-button type="button" routerLink="/profile">Cancel</button>
          </div>
        </form>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .edit-card { max-width: 600px; }
    .full-width { width: 100%; }
    .form-actions { display: flex; gap: 8px; margin-top: 16px; }
  `]
})
export class ProfileEditComponent implements OnInit, OnDestroy {
  // Untyped FormGroup — Angular 14 pattern
  // In Angular 14+ should use typed FormGroup<{ name: FormControl<string>, ... }>
  profileForm: FormGroup;
  isSaving = false;
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.profileForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      address: [''],
      bio: ['', Validators.maxLength(500)],
      preferences: this.fb.group({
        emailNotifications: [true],
        darkMode: [false],
        language: ['en'],
        timezone: ['UTC']
      })
    });

    this.userService.getProfile()
      .pipe(takeUntil(this.destroy$))
      .subscribe(profile => this.profileForm.patchValue(profile));
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      this.isSaving = true;
      this.userService.updateProfile(this.profileForm.value)
        .pipe(takeUntil(this.destroy$))
        .subscribe(
          () => {
            this.notificationService.success('Profile updated successfully');
            this.router.navigate(['/profile']);
          },
          error => {
            this.notificationService.error('Failed to update profile');
            this.isSaving = false;
          }
        );
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
