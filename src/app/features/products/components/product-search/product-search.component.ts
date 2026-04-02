import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, FormControl } from '@angular/forms';
import { Observable, Subject } from 'rxjs';
import { startWith, map, takeUntil, debounceTime } from 'rxjs/operators';
import { ProductService, Product, ProductFilters } from '../../services/product.service';

@Component({
  selector: 'app-product-search',
  template: `
    <mat-card class="search-card">
      <mat-card-header>
        <mat-card-title>Advanced Product Search</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <form [formGroup]="searchForm" class="search-form">
          <mat-form-field appearance="outline">
            <mat-label>Product Name</mat-label>
            <input matInput formControlName="search" [matAutocomplete]="auto">
            <mat-autocomplete #auto="matAutocomplete">
              <mat-option *ngFor="let option of filteredSuggestions$ | async" [value]="option">
                {{ option }}
              </mat-option>
            </mat-autocomplete>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Category</mat-label>
            <mat-select formControlName="category">
              <mat-option value="">All Categories</mat-option>
              <mat-option *ngFor="let cat of categories$ | async" [value]="cat">{{ cat }}</mat-option>
            </mat-select>
          </mat-form-field>

          <div class="price-range">
            <mat-form-field appearance="outline">
              <mat-label>Min Price</mat-label>
              <input matInput type="number" formControlName="minPrice">
              <span matPrefix>$&nbsp;</span>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Max Price</mat-label>
              <input matInput type="number" formControlName="maxPrice">
              <span matPrefix>$&nbsp;</span>
            </mat-form-field>
          </div>

          <mat-form-field appearance="outline">
            <mat-label>Sort By</mat-label>
            <mat-select formControlName="sortBy">
              <mat-option value="name">Name</mat-option>
              <mat-option value="price">Price</mat-option>
              <mat-option value="rating">Rating</mat-option>
              <mat-option value="stock">Stock</mat-option>
            </mat-select>
          </mat-form-field>

          <div class="form-actions">
            <button mat-raised-button color="primary" (click)="applyFilters()">
              <mat-icon>search</mat-icon> Search
            </button>
            <button mat-stroked-button (click)="resetFilters()">
              <mat-icon>clear</mat-icon> Reset
            </button>
          </div>
        </form>
      </mat-card-content>
    </mat-card>

    <div class="results-grid">
      <mat-card *ngFor="let product of products$ | async" class="product-card" [routerLink]="['../', product.id]">
        <mat-card-header>
          <mat-card-title>{{ product.name }}</mat-card-title>
          <mat-card-subtitle>{{ product.category }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>{{ product.description | slice:0:100 }}...</p>
          <div class="product-meta">
            <span class="price">{{ product.price | currencyFormat }}</span>
            <mat-chip-list>
              <mat-chip *ngFor="let tag of product.tags">{{ tag }}</mat-chip>
            </mat-chip-list>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .search-card { margin-bottom: 24px; }
    .search-form { display: flex; flex-direction: column; gap: 8px; }
    .price-range { display: flex; gap: 16px; }
    .price-range mat-form-field { flex: 1; }
    .form-actions { display: flex; gap: 8px; }
    .results-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
    .product-card { cursor: pointer; }
    .product-card:hover { box-shadow: 0 4px 8px rgba(0,0,0,0.12); }
    .product-meta { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; }
    .price { font-size: 18px; font-weight: 600; color: #1976d2; }
  `]
})
export class ProductSearchComponent implements OnInit, OnDestroy {
  // Untyped FormGroup — Angular 14 pattern
  // Should migrate to typed FormGroup in Angular 14+ / strictly typed in 18
  searchForm: FormGroup;
  products$: Observable<Product[]>;
  categories$: Observable<string[]>;
  filteredSuggestions$: Observable<string[]>;
  private destroy$ = new Subject<void>();

  private suggestions = ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Toys', 'Automotive'];

  constructor(
    private fb: FormBuilder,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    // Untyped FormGroup creation — Angular 14 pattern
    this.searchForm = this.fb.group({
      search: [''],
      category: [''],
      minPrice: [null],
      maxPrice: [null],
      sortBy: ['name'],
      sortDirection: ['asc']
    });

    this.products$ = this.productService.products$;
    this.categories$ = this.productService.categories$;

    this.filteredSuggestions$ = this.searchForm.get('search').valueChanges.pipe(
      startWith(''),
      map(value => this.filterSuggestions(value || ''))
    );

    // Auto-apply filters on form changes
    this.searchForm.valueChanges
      .pipe(debounceTime(500), takeUntil(this.destroy$))
      .subscribe(filters => this.productService.updateFilters(filters));
  }

  applyFilters(): void {
    this.productService.updateFilters(this.searchForm.value);
  }

  resetFilters(): void {
    this.searchForm.reset({
      search: '',
      category: '',
      minPrice: null,
      maxPrice: null,
      sortBy: 'name',
      sortDirection: 'asc'
    });
  }

  private filterSuggestions(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.suggestions.filter(s => s.toLowerCase().includes(filterValue));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
