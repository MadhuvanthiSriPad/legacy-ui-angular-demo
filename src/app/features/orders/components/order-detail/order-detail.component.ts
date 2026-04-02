import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subject } from 'rxjs';
import { switchMap, takeUntil, pluck } from 'rxjs/operators';
import { OrderService, Order } from '../../services/order.service';

@Component({
  selector: 'app-order-detail',
  template: `
    <div *ngIf="order" class="order-detail">
      <div class="detail-header">
        <button mat-icon-button routerLink="/orders"><mat-icon>arrow_back</mat-icon></button>
        <h2>Order {{ order.id }}</h2>
      </div>

      <app-order-tracker [status]="order.status"></app-order-tracker>

      <mat-card class="order-info">
        <mat-card-header><mat-card-title>Order Details</mat-card-title></mat-card-header>
        <mat-card-content>
          <p><strong>Customer:</strong> {{ order.customerName }}</p>
          <p><strong>Date:</strong> {{ order.createdAt | date:'full' }}</p>
          <p><strong>Tracking:</strong> {{ order.trackingNumber || 'N/A' }}</p>

          <h3>Items</h3>
          <table mat-table [dataSource]="order.items">
            <ng-container matColumnDef="productName">
              <th mat-header-cell *matHeaderCellDef>Product</th>
              <td mat-cell *matCellDef="let item">{{ item.productName }}</td>
            </ng-container>
            <ng-container matColumnDef="quantity">
              <th mat-header-cell *matHeaderCellDef>Qty</th>
              <td mat-cell *matCellDef="let item">{{ item.quantity }}</td>
            </ng-container>
            <ng-container matColumnDef="unitPrice">
              <th mat-header-cell *matHeaderCellDef>Unit Price</th>
              <td mat-cell *matCellDef="let item">{{ item.unitPrice | currencyFormat }}</td>
            </ng-container>
            <ng-container matColumnDef="total">
              <th mat-header-cell *matHeaderCellDef>Total</th>
              <td mat-cell *matCellDef="let item">{{ item.total | currencyFormat }}</td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="['productName', 'quantity', 'unitPrice', 'total']"></tr>
            <tr mat-row *matRowDef="let row; columns: ['productName', 'quantity', 'unitPrice', 'total']"></tr>
          </table>

          <div class="order-total">
            <strong>Total: {{ order.total | currencyFormat }}</strong>
          </div>
        </mat-card-content>
      </mat-card>

      <mat-card class="shipping-info">
        <mat-card-header><mat-card-title>Shipping Address</mat-card-title></mat-card-header>
        <mat-card-content>
          <p>{{ order.shippingAddress.street }}</p>
          <p>{{ order.shippingAddress.city }}, {{ order.shippingAddress.state }} {{ order.shippingAddress.zipCode }}</p>
          <p>{{ order.shippingAddress.country }}</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .detail-header { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
    .order-info, .shipping-info { margin-bottom: 16px; }
    table { width: 100%; }
    .order-total { text-align: right; margin-top: 16px; font-size: 18px; }
  `]
})
export class OrderDetailComponent implements OnInit, OnDestroy {
  order: Order;
  private destroy$ = new Subject<void>();

  constructor(private route: ActivatedRoute, private orderService: OrderService) {}

  ngOnInit(): void {
    this.route.params.pipe(
      pluck('id'),
      switchMap(id => this.orderService.getOrder(id)),
      takeUntil(this.destroy$)
    ).subscribe(order => this.order = order);
  }

  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }
}
