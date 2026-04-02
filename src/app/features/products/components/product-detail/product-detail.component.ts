import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { switchMap, takeUntil, pluck } from 'rxjs/operators';
import { MatDialog } from '@angular/material/dialog';
import { ProductService, Product } from '../../services/product.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-product-detail',
  template: `
    <app-loading-spinner [isLoading]="isLoading" message="Loading product..."></app-loading-spinner>

    <div class="product-detail" *ngIf="product && !isLoading">
      <div class="detail-header">
        <button mat-icon-button routerLink="/products"><mat-icon>arrow_back</mat-icon></button>
        <h2>{{ product.name }}</h2>
        <span class="spacer"></span>
        <button mat-raised-button color="warn" (click)="confirmDelete()">
          <mat-icon>delete</mat-icon> Delete
        </button>
      </div>

      <mat-tab-group>
        <mat-tab label="Overview">
          <div class="tab-content">
            <mat-card>
              <mat-card-content>
                <div class="overview-grid">
                  <div class="detail-field">
                    <label>SKU</label>
                    <span>{{ product.sku }}</span>
                  </div>
                  <div class="detail-field">
                    <label>Category</label>
                    <mat-chip-list><mat-chip color="primary" selected>{{ product.category }}</mat-chip></mat-chip-list>
                  </div>
                  <div class="detail-field">
                    <label>Price</label>
                    <span class="price">{{ product.price | currencyFormat }}</span>
                  </div>
                  <div class="detail-field">
                    <label>Stock</label>
                    <span [class.low-stock]="product.stock < 10">{{ product.stock }} units</span>
                  </div>
                  <div class="detail-field">
                    <label>Rating</label>
                    <span>{{ product.rating }}/5 ({{ product.reviews }} reviews)</span>
                  </div>
                </div>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-tab>

        <mat-tab label="Description">
          <div class="tab-content">
            <mat-card>
              <mat-card-content>
                <p>{{ product.description }}</p>
                <mat-expansion-panel>
                  <mat-expansion-panel-header>
                    <mat-panel-title>Tags</mat-panel-title>
                  </mat-expansion-panel-header>
                  <mat-chip-list>
                    <mat-chip *ngFor="let tag of product.tags">{{ tag }}</mat-chip>
                  </mat-chip-list>
                </mat-expansion-panel>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-tab>

        <mat-tab label="History">
          <div class="tab-content">
            <mat-card>
              <mat-card-content>
                <p>Created: {{ product.createdAt | date:'medium' }}</p>
                <p>Last Updated: {{ product.updatedAt | date:'medium' }}</p>
              </mat-card-content>
            </mat-card>
          </div>
        </mat-tab>
      </mat-tab-group>
    </div>
  `,
  styles: [`
    .detail-header { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
    .spacer { flex: 1; }
    .tab-content { padding: 16px 0; }
    .overview-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    .detail-field label { display: block; color: rgba(0,0,0,0.54); font-size: 12px; margin-bottom: 4px; }
    .price { font-size: 24px; font-weight: 600; color: #1976d2; }
    .low-stock { color: #f44336; font-weight: bold; }
  `]
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  product: Product | null = null;
  isLoading = true;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private dialog: MatDialog,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    // Using deprecated 'pluck' — should be map(params => params['id'])
    this.route.params.pipe(
      pluck('id'),
      switchMap(id => this.productService.getProduct(id)),
      takeUntil(this.destroy$)
    ).subscribe(
      product => {
        this.product = product;
        this.isLoading = false;
      },
      error => {
        this.notificationService.error('Failed to load product');
        this.router.navigate(['/products']);
      }
    );
  }

  confirmDelete(): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Product',
        message: `Are you sure you want to delete "${this.product.name}"?`,
        confirmText: 'Delete'
      }
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe(confirmed => {
      if (confirmed) {
        this.productService.deleteProduct(this.product.id).subscribe(
          () => {
            this.notificationService.success('Product deleted');
            this.router.navigate(['/products']);
          },
          () => this.notificationService.error('Failed to delete product')
        );
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
