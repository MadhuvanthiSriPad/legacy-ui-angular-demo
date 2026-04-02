import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { DashboardService, DashboardStats, RecentOrder } from '../services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <h2>Dashboard</h2>
    <div class="stats-grid" *ngIf="stats$ | async as stats">
      <app-stats-card title="Total Products" [value]="stats.totalProducts" icon="inventory" color="#1976d2"></app-stats-card>
      <app-stats-card title="Total Orders" [value]="stats.totalOrders" icon="shopping_cart" color="#388e3c"></app-stats-card>
      <app-stats-card title="Revenue" [value]="stats.totalRevenue" icon="attach_money" color="#f57c00" [isCurrency]="true"></app-stats-card>
      <app-stats-card title="Active Users" [value]="stats.activeUsers" icon="people" color="#7b1fa2"></app-stats-card>
      <app-stats-card title="Pending Orders" [value]="stats.pendingOrders" icon="pending" color="#d32f2f"></app-stats-card>
      <app-stats-card title="Low Stock" [value]="stats.lowStockItems" icon="warning" color="#ffa000"></app-stats-card>
    </div>
    <app-recent-orders [orders]="recentOrders$ | async"></app-recent-orders>
  `,
  styles: [`
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }
  `]
})
export class DashboardComponent implements OnInit {
  stats$: Observable<DashboardStats>;
  recentOrders$: Observable<RecentOrder[]>;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.stats$ = this.dashboardService.stats$;
    this.recentOrders$ = this.dashboardService.recentOrders$;
  }
}
