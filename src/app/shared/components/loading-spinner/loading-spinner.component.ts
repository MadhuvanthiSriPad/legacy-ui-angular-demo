import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  template: `
    <div class="spinner-container" *ngIf="isLoading">
      <mat-spinner [diameter]="diameter"></mat-spinner>
      <p *ngIf="message">{{ message }}</p>
    </div>
  `,
  styles: [`.spinner-container { display: flex; flex-direction: column; align-items: center; padding: 48px; }`]
})
export class LoadingSpinnerComponent {
  @Input() isLoading = false;
  @Input() diameter = 48;
  @Input() message?: string;
}
