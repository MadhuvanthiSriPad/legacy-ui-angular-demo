import { Injectable } from '@angular/core';
import { Observable, combineLatest, timer } from 'rxjs';
import { map, switchMap, shareReplay, pluck } from 'rxjs/operators';
import { ApiService } from '../../../core/services/api.service';

export interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  activeUsers: number;
  pendingOrders: number;
  lowStockItems: number;
}

export interface RecentOrder {
  id: string;
  customerName: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  items: number;
}

@Injectable()
export class DashboardService {
  // Auto-refresh stats every 30 seconds
  stats$: Observable<DashboardStats> = timer(0, 30000).pipe(
    switchMap(() => this.apiService.get<DashboardStats>('/dashboard/stats')),
    shareReplay(1)
  );

  // Deprecated 'pluck' usage
  recentOrders$: Observable<RecentOrder[]> = this.apiService
    .get<{ orders: RecentOrder[] }>('/dashboard/recent-orders')
    .pipe(pluck('orders'), shareReplay(1));

  totalRevenue$: Observable<number> = this.stats$.pipe(pluck('totalRevenue'));
  pendingCount$: Observable<number> = this.stats$.pipe(pluck('pendingOrders'));

  summary$: Observable<{ revenue: number; orders: number; growth: number }> = combineLatest([
    this.totalRevenue$,
    this.stats$.pipe(pluck('totalOrders'))
  ]).pipe(
    map(([revenue, orders]) => ({
      revenue,
      orders,
      growth: orders > 0 ? (revenue / orders) : 0
    }))
  );

  constructor(private apiService: ApiService) {}
}
