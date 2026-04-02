import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { switchMap, pluck, tap, shareReplay, map } from 'rxjs/operators';
import { ApiService, PaginatedResponse } from '../../../core/services/api.service';

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  createdAt: string;
  updatedAt: string;
  trackingNumber?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

@Injectable()
export class OrderService {
  private refreshSubject = new BehaviorSubject<void>(undefined);

  orders$: Observable<Order[]> = this.refreshSubject.pipe(
    switchMap(() => this.apiService.get<{ orders: Order[] }>('/orders')),
    // Deprecated 'pluck'
    pluck('orders'),
    shareReplay(1)
  );

  pendingOrders$: Observable<Order[]> = this.orders$.pipe(
    map(orders => orders.filter(o => o.status === 'pending'))
  );

  constructor(private apiService: ApiService) {}

  getOrder(id: string): Observable<Order> {
    return this.apiService.get<Order>(`/orders/${id}`);
  }

  updateStatus(id: string, status: Order['status']): Observable<Order> {
    return this.apiService.put<Order>(`/orders/${id}/status`, { status })
      .pipe(tap(() => this.refreshSubject.next()));
  }

  cancelOrder(id: string): Observable<void> {
    return this.apiService.post<void>(`/orders/${id}/cancel`, {})
      .pipe(tap(() => this.refreshSubject.next()));
  }

  refresh(): void { this.refreshSubject.next(); }
}
