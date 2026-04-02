import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, combineLatest, throwError } from 'rxjs';
import { map, switchMap, catchError, debounceTime, distinctUntilChanged, pluck, tap, shareReplay } from 'rxjs/operators';
import { ApiService, PaginatedResponse } from '../../../core/services/api.service';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  sku: string;
  stock: number;
  imageUrl: string;
  rating: number;
  reviews: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductFilters {
  search: string;
  category: string;
  minPrice: number | null;
  maxPrice: number | null;
  sortBy: string;
  sortDirection: 'asc' | 'desc';
}

@Injectable()
export class ProductService {
  private filtersSubject = new BehaviorSubject<ProductFilters>({
    search: '',
    category: '',
    minPrice: null,
    maxPrice: null,
    sortBy: 'name',
    sortDirection: 'asc'
  });

  private pageSubject = new BehaviorSubject<{ page: number; pageSize: number }>({ page: 1, pageSize: 20 });
  private refreshSubject = new BehaviorSubject<void>(undefined);

  filters$ = this.filtersSubject.asObservable();

  // Using deprecated 'pluck' operator - should migrate to map(res => res.data)
  products$: Observable<Product[]> = combineLatest([
    this.filtersSubject.pipe(debounceTime(300), distinctUntilChanged()),
    this.pageSubject,
    this.refreshSubject
  ]).pipe(
    switchMap(([filters, page]) =>
      this.apiService.getPaginated<Product>('/products', page.page, page.pageSize, filters)
    ),
    pluck('data'),
    shareReplay(1),
    catchError(error => {
      console.error('Failed to load products:', error);
      return throwError(error);
    })
  );

  // Deprecated 'pluck' for nested extraction
  categories$: Observable<string[]> = this.apiService.get<{ categories: string[] }>('/products/categories')
    .pipe(pluck('categories'), shareReplay(1));

  constructor(private apiService: ApiService) {}

  getProduct(id: string): Observable<Product> {
    return this.apiService.get<Product>(`/products/${id}`);
  }

  updateFilters(filters: Partial<ProductFilters>): void {
    const current = this.filtersSubject.getValue();
    this.filtersSubject.next({ ...current, ...filters });
  }

  setPage(page: number, pageSize: number): void {
    this.pageSubject.next({ page, pageSize });
  }

  refresh(): void {
    this.refreshSubject.next();
  }

  createProduct(product: Partial<Product>): Observable<Product> {
    return this.apiService.post<Product>('/products', product)
      .pipe(tap(() => this.refresh()));
  }

  updateProduct(id: string, product: Partial<Product>): Observable<Product> {
    return this.apiService.put<Product>(`/products/${id}`, product)
      .pipe(tap(() => this.refresh()));
  }

  deleteProduct(id: string): Observable<void> {
    return this.apiService.delete<void>(`/products/${id}`)
      .pipe(tap(() => this.refresh()));
  }
}
