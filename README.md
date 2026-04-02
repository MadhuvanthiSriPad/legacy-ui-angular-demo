# Legacy UI Angular Demo — Angular 14 Enterprise Application

An Angular 14 enterprise application built with Angular Material and RxJS. This application manages products, orders, user profiles, and provides a real-time dashboard for business analytics.

## Architecture

```
AppModule
├── CoreModule (singleton services, guards, interceptors)
│   ├── AuthService (authentication, JWT token management)
│   ├── ApiService (generic HTTP client with pagination)
│   ├── NotificationService (snackbar notifications, history)
│   ├── AuthGuard (route protection - class-based CanActivate)
│   └── AuthInterceptor (JWT injection, 401 refresh handling)
├── SharedModule (reusable components, Material imports, pipes, directives)
│   ├── HeaderComponent (navigation, notifications, user menu)
│   ├── FooterComponent
│   ├── LoadingSpinnerComponent
│   ├── ConfirmDialogComponent (Material dialog)
│   ├── CurrencyFormatPipe
│   └── HighlightDirective
└── Feature Modules (lazy-loaded)
    ├── DashboardModule
    │   ├── DashboardComponent (stats overview)
    │   ├── StatsCardComponent (reusable metric card)
    │   ├── RecentOrdersComponent (Material table)
    │   └── DashboardService (auto-refresh, combineLatest)
    ├── ProductsModule
    │   ├── ProductListComponent (Material table, sort, paginate, filter)
    │   ├── ProductDetailComponent (Material tabs, expansion panels)
    │   ├── ProductSearchComponent (reactive forms, autocomplete)
    │   └── ProductService (BehaviorSubject filters, debounced search)
    ├── OrdersModule
    │   ├── OrderListComponent (Material table, sort, paginate)
    │   ├── OrderDetailComponent (order items, shipping)
    │   ├── OrderTrackerComponent (Material stepper)
    │   └── OrderService (status management, refresh pattern)
    └── UserProfileModule
        ├── ProfileViewComponent (Material list, expansion panel)
        ├── ProfileEditComponent (reactive forms, validation)
        └── UserService (profile CRUD, preferences)
```

## Tech Stack

- **Framework:** Angular 14.2
- **UI Library:** Angular Material 14.2 (pre-MDC)
- **State Management:** RxJS BehaviorSubjects, combineLatest patterns
- **Forms:** Reactive Forms (untyped FormGroup/FormControl)
- **HTTP:** HttpClient with interceptors
- **Routing:** Lazy-loaded feature modules, class-based guards
- **Testing:** Jasmine + Karma
- **Styling:** SCSS with Material theming

## Known Migration Targets (Angular 14 → 18)

### Breaking Changes to Address

1. **Angular Material MDC Migration (v15)**
   - All `mat-*` CSS classes renamed to `mat-mdc-*` or `mdc-*`
   - `mat-chip-list` → `mat-chip-set` / `mat-chip-listbox`
   - Theme mixin changes from `@include angular-material-theme()` to new API
   - Custom Material styling overrides need updating

2. **Deprecated RxJS Operators**
   - `pluck()` used in 8+ locations → migrate to `map(x => x.property)`
   - `throwError(error)` → `throwError(() => error)`
   - Deprecated subscribe signatures `subscribe(next, error)` → `subscribe({ next, error })`

3. **Untyped Reactive Forms**
   - `FormGroup` and `FormControl` without type parameters
   - `FormBuilder.group()` returns untyped group
   - Should migrate to strictly typed forms

4. **Class-Based Route Guards (v15+ deprecated)**
   - `AuthGuard implements CanActivate` → functional guard pattern
   - `canActivate: [AuthGuard]` → `canActivate: [() => inject(AuthService).isAuthenticated$]`

5. **Build System (v17+)**
   - Webpack → esbuild/Vite build system
   - `@angular-devkit/build-angular:browser` → `application` builder

6. **Control Flow (v17+)**
   - `*ngIf` → `@if`
   - `*ngFor` → `@for`
   - Old syntax still supported but new syntax recommended

7. **Standalone Components (v15+)**
   - NgModule-based architecture → optional standalone components
   - Can migrate incrementally

## Angular Material Components Used

| Component | Location | MDC Impact |
|-----------|----------|-----------|
| mat-table | ProductList, OrderList, RecentOrders, OrderDetail | Class renames |
| mat-paginator | ProductList, OrderList | Class renames |
| mat-sort | ProductList, OrderList | Class renames |
| mat-form-field | ProductSearch, ProfileEdit, ProductList, OrderList | Class renames |
| mat-dialog | ConfirmDialog, ProductList, ProductDetail | API changes |
| mat-sidenav | AppComponent | Class renames |
| mat-toolbar | AppComponent, Footer | Class renames |
| mat-card | Dashboard, ProductSearch, ProductDetail, OrderDetail, Profile | Class renames |
| mat-tabs | ProductDetail | Class renames |
| mat-stepper | OrderTracker | Class renames |
| mat-chip-list | ProductList, ProductDetail, ProductSearch, OrderList, RecentOrders | **Renamed to mat-chip-set** |
| mat-expansion-panel | ProductDetail, ProfileView | Class renames |
| mat-autocomplete | ProductSearch | Class renames |
| mat-select | ProductSearch, ProfileEdit | Class renames |
| mat-menu | Header, ProductList | Class renames |
| mat-snack-bar | NotificationService | Class renames |
| mat-datepicker | SharedModule (imported) | Class renames |

## Development

```bash
npm install
ng serve        # Dev server at localhost:4200
ng test         # Run unit tests
ng build        # Production build
```
