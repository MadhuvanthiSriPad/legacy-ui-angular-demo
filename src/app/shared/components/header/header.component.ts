import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { AuthService, User } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-header',
  template: `
    <div class="header-actions">
      <button mat-icon-button [matMenuTriggerFor]="notificationMenu">
        <mat-icon [matBadge]="unreadCount" matBadgeColor="warn" [matBadgeHidden]="unreadCount === 0">notifications</mat-icon>
      </button>
      <mat-menu #notificationMenu="matMenu">
        <button mat-menu-item *ngFor="let n of (notificationService.notificationHistory$ | async)">
          <mat-icon>{{ n.type === 'error' ? 'error' : 'info' }}</mat-icon>
          <span>{{ n.message }}</span>
        </button>
      </mat-menu>
      <button mat-icon-button [matMenuTriggerFor]="userMenu" *ngIf="currentUser">
        <mat-icon>account_circle</mat-icon>
      </button>
      <mat-menu #userMenu="matMenu">
        <button mat-menu-item routerLink="/profile"><mat-icon>person</mat-icon><span>{{ currentUser?.name }}</span></button>
        <button mat-menu-item (click)="logout()"><mat-icon>exit_to_app</mat-icon><span>Logout</span></button>
      </mat-menu>
    </div>
  `,
  styles: [`.header-actions { display: flex; align-items: center; gap: 8px; }`]
})
export class HeaderComponent implements OnInit, OnDestroy {
  currentUser: User | null = null;
  unreadCount = 0;
  private destroy$ = new Subject<void>();

  constructor(private authService: AuthService, public notificationService: NotificationService) {}

  ngOnInit(): void {
    this.authService.currentUser$.pipe(takeUntil(this.destroy$)).subscribe(user => this.currentUser = user);
    this.notificationService.unreadCount$.pipe(takeUntil(this.destroy$)).subscribe(count => this.unreadCount = count);
  }

  logout(): void { this.authService.logout(); }
  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }
}
