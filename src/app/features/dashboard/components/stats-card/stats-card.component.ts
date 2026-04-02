import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stats-card',
  template: `
    <mat-card class="stats-card">
      <mat-card-content>
        <div class="stats-icon" [style.background-color]="color">
          <mat-icon>{{ icon }}</mat-icon>
        </div>
        <div class="stats-info">
          <span class="stats-title">{{ title }}</span>
          <span class="stats-value">{{ isCurrency ? (value | currencyFormat) : value }}</span>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .stats-card { cursor: pointer; transition: transform 0.2s; }
    .stats-card:hover { transform: translateY(-2px); }
    mat-card-content { display: flex; align-items: center; gap: 16px; }
    .stats-icon { width: 48px; height: 48px; border-radius: 8px; display: flex; align-items: center; justify-content: center; }
    .stats-icon mat-icon { color: white; }
    .stats-info { display: flex; flex-direction: column; }
    .stats-title { font-size: 12px; color: rgba(0,0,0,0.54); }
    .stats-value { font-size: 24px; font-weight: 600; }
  `]
})
export class StatsCardComponent {
  @Input() title: string;
  @Input() value: number;
  @Input() icon: string;
  @Input() color = '#1976d2';
  @Input() isCurrency = false;
}
