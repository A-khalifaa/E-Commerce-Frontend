import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ProductService } from '../../core/services/product-service';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environment/environment';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { UserService } from '../../core/services/user-service';
import { OrderService } from '../../core/services/order-service';
import { ReportService } from '../../core/services/report-service';
import { IOrder, IOrdersRes } from '../../core/models/order.model';
import { IReportResponse } from '../../core/models/report.model';
import { IUsersRes } from '../../core/models/user.model';
import { forkJoin, merge, of, timer } from 'rxjs';
import { catchError, debounceTime, filter, finalize, map, switchMap } from 'rxjs/operators';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { LocalDatePipe } from '../../core/pipes/local-date.pipe';

@Component({
  selector: 'app-admin-overview',
  imports: [CommonModule, RouterLink, TranslatePipe, LocalDatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly translate = inject(TranslateService);

  products: any[] = [];
  filteredProducts: any[] = [];
  paginatedProducts: any[] = [];
  searchTerm = '';
  currentPage = 1;
  pageSize = 6;
  totalPages = 1;
  imageBase = environment.staticFilesURL;
  usersCount = 0;
  adminCount = 0;
  customerCount = 0;
  ordersCount = 0;
  totalRevenue = 0;
  recentOrders: IOrder[] = [];
  isStatsLoading = false;
  statsError = '';

  constructor(
    private productService: ProductService,
    private _router: Router,
    private _userService: UserService,
    private _orderService: OrderService,
    private _reportService: ReportService
  ) {
    this.translate.onLangChange.subscribe(() => this.cdr.markForCheck());
    const emptyUsers: IUsersRes = { message: '', data: [] };
    const emptyOrders: IOrdersRes = { message: '', data: [] };
    const emptyReport: IReportResponse = { message: '', data: [] };

    merge(
      timer(0),
      this._router.events.pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        filter((e) => e.urlAfterRedirects.includes('/dashboard/overview')),
      ),
    )
      .pipe(
        debounceTime(0),
        // Cancel in-flight loads when navigation fires again (avoids race / stale empty data).
        switchMap(() => {
          this.statsError = '';
          this.isStatsLoading = true;

          return forkJoin({
            products: this.productService.getProducts().pipe(
              map((res) => (Array.isArray(res?.data) ? res.data : [])),
              catchError(() => of([])),
            ),
            users: this._userService
              .getAllUsers()
              .pipe(catchError(() => of(emptyUsers))),
            orders: this._orderService
              .getAllOrders()
              .pipe(catchError(() => of(emptyOrders))),
            report: this._reportService
              .getSalesReport()
              .pipe(catchError(() => of(emptyReport))),
          }).pipe(
            finalize(() => {
              this.isStatsLoading = false;
              // Zoneless: HTTP completion does not always schedule CD for manual subscribe().
              this.cdr.markForCheck();
            }),
          );
        }),
        takeUntilDestroyed(),
      )
      .subscribe({
        next: ({ products, users, orders, report }) => {
          this.products = products;
          this.applyFilters();

          const userList = users.data ?? [];
          this.usersCount = userList.length;
          this.adminCount = userList.filter((u: { role?: string }) => u.role === 'admin').length;
          this.customerCount = userList.filter((u: { role?: string }) => u.role === 'user').length;
          const orderList = orders.data ?? [];
          this.ordersCount = orderList.length;
          this.recentOrders = orderList.slice(0, 5) as IOrder[];

          const payload = report.data?.[0];
          const stats = payload?.ovarallStats?.[0];
          this.totalRevenue =
            stats?.totalSalesAmount != null ? stats.totalSalesAmount : 0;
          this.cdr.markForCheck();
        },
        error: () => {
          this.statsError = this.translate.instant('errors.dashboardLoad');
          this.isStatsLoading = false;
          this.cdr.markForCheck();
        },
      });
  }

  applyFilters() {
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredProducts = this.products.filter((product) => {
      const name = (product.name || '').toLowerCase();
      const desc = (product.desc || '').toLowerCase();
      return name.includes(term) || desc.includes(term);
    });

    this.totalPages = Math.max(1, Math.ceil(this.filteredProducts.length / this.pageSize));
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    }
    this.updatePaginatedProducts();
  }

  updatePaginatedProducts() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedProducts = this.filteredProducts.slice(start, end);
  }

  onSearchChange(value: string) {
    this.searchTerm = value;
    this.currentPage = 1;
    this.applyFilters();
  }

  changePage(nextPage: number) {
    if (nextPage < 1 || nextPage > this.totalPages) {
      return;
    }
    this.currentPage = nextPage;
    this.updatePaginatedProducts();
  }

  deleteProduct(id: string) {
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.products = this.products.filter((p) => p._id !== id);
        this.applyFilters();
      },
      error: (err) => console.log(err),
    });
  }

  editProduct(id: string) {
    this._router.navigate(['/dashboard/products', id, 'edit']);
  }
}
