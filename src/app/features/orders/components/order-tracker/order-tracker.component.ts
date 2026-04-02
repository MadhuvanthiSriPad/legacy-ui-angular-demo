import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-order-tracker',
  template: `
    <mat-card class="tracker-card">
      <mat-card-content>
        <mat-stepper [linear]="false" #stepper>
          <mat-step [completed]="stepIndex >= 0" label="Order Placed"></mat-step>
          <mat-step [completed]="stepIndex >= 1" label="Processing"></mat-step>
          <mat-step [completed]="stepIndex >= 2" label="Shipped"></mat-step>
          <mat-step [completed]="stepIndex >= 3" label="Delivered"></mat-step>
        </mat-stepper>
        <p *ngIf="status === 'cancelled'" class="cancelled-notice">
          <mat-icon color="warn">cancel</mat-icon> This order has been cancelled.
        </p>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .tracker-card { margin-bottom: 24px; }
    .cancelled-notice { display: flex; align-items: center; gap: 8px; color: #f44336; margin-top: 16px; }
  `]
})
export class OrderTrackerComponent {
  @Input() status: string;

  get stepIndex(): number {
    const steps: Record<string, number> = { pending: 0, processing: 1, shipped: 2, delivered: 3 };
    return steps[this.status] ?? -1;
  }
}
