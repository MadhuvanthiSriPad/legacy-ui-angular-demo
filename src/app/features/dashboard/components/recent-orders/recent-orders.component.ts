import { Component, Input } from '@angular/core';
import { RecentOrder } from '../../services/dashboard.service';

@Component({
  selector: 'app-recent-orders',
  template: `
    <mat-card>
      <mat-card-header><mat-card-title>Recent Orders</mat-card-title></mat-card-header>
      <mat-card-content>
        <table mat-table [dataSource]="orders || []" class="orders-table">
          <ng-container matColumnDef="id">
            <th mat-header-cell *matHeaderCellDef>Order ID</th>
            <td mat-cell *matCellDef="let order">{{ order.id }}</td>
          </ng-container>
          <ng-container matColumnDef="customerName">
            <th mat-header-cell *matHeaderCellDef>Customer</th>
            <td mat-cell *matCellDef="let order">{{ order.customerName }}</td>
          </ng-container>
          <ng-container matColumnDef="total">
            <th mat-header-cell *matHeaderCellDef>Total</th>
            <td mat-cell *matCellDef="let order">{{ order.total | currencyFormat }}</td>
          </ng-container>
          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef>Status</th>
            <td mat-cell *matCellDef="let order">
              <mat-chip-list><mat-chip [color]="getStatusColor(order.status)" selected>{{ order.status }}</mat-chip></mat-chip-list>
            </td>
          </ng-container>
          <ng-container matColumnDef="date">
            <th mat-header-cell *matHeaderCellDef>Date</th>
            <td mat-cell *matCellDef="let order">{{ order.date | date:'short' }}</td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;" routerLink="/orders/{{ row.id }}"></tr>
        </table>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`.orders-table { width: 100%; } tr.mat-row { cursor: pointer; } tr.mat-row:hover { background: #f5f5f5; }`]
})
export class RecentOrdersComponent {
  @Input() orders: RecentOrder[];
  displayedColumns = ['id', 'customerName', 'total', 'status', 'date'];

  getStatusColor(status: string): string {
    const colors: Record<string, string> = { pending: 'warn', processing: 'accent', shipped: 'primary', delivered: 'primary', cancelled: 'warn' };
    return colors[status] || '';
  }
}
