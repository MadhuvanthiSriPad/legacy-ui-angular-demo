import { Injectable } from '@angular/core';
import { Subject, Observable, BehaviorSubject } from 'rxjs';
import { scan, startWith, map } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  timestamp: Date;
  read: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationSubject = new Subject<Notification>();
  private unreadCountSubject = new BehaviorSubject<number>(0);

  notifications$ = this.notificationSubject.asObservable();
  unreadCount$ = this.unreadCountSubject.asObservable();

  // Accumulate notifications using scan operator
  notificationHistory$: Observable<Notification[]> = this.notifications$.pipe(
    scan((acc: Notification[], notification: Notification) => [notification, ...acc], []),
    startWith([])
  );

  constructor(private snackBar: MatSnackBar) {}

  success(message: string): void {
    this.emit({ type: 'success', message });
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: ['mat-snackbar-success']
    });
  }

  error(message: string): void {
    this.emit({ type: 'error', message });
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      panelClass: ['mat-snackbar-error']
    });
  }

  warning(message: string): void {
    this.emit({ type: 'warning', message });
    this.snackBar.open(message, 'Close', {
      duration: 4000,
      panelClass: ['mat-snackbar-warning']
    });
  }

  info(message: string): void {
    this.emit({ type: 'info', message });
  }

  markAsRead(id: string): void {
    const count = this.unreadCountSubject.getValue();
    if (count > 0) {
      this.unreadCountSubject.next(count - 1);
    }
  }

  private emit(partial: Omit<Notification, 'id' | 'timestamp' | 'read'>): void {
    const notification: Notification = {
      ...partial,
      id: this.generateId(),
      timestamp: new Date(),
      read: false
    };
    this.notificationSubject.next(notification);
    this.unreadCountSubject.next(this.unreadCountSubject.getValue() + 1);
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 11);
  }
}
