import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IOrder, TOrderStatus } from '../../core/models/order.model';
import { OrderService } from '../../core/services/order-service';
import { finalize } from 'rxjs/operators';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { LocalDatePipe } from '../../core/pipes/local-date.pipe';

@Component({
  selector: 'app-orders',
  imports: [CommonModule, FormsModule, TranslatePipe, LocalDatePipe],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly translate = inject(TranslateService);

  constructor(private _orderService: OrderService) {}

  orders: IOrder[] = [];
  errorMessage = '';
  successMessage = '';
  isLoading = false;
  selectedStatusFilter = '';

  readonly statusOptions: TOrderStatus[] = [
    'pending',
    'confirmed',
    'shipped',
    'delivered',
    'cancelled',
  ];

  ngOnInit(): void {
    this.translate.onLangChange.subscribe(() => this.cdr.markForCheck());
    this.loadOrders();
  }

  loadOrders() {
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.markForCheck();

    this._orderService
      .getAllOrders(this.selectedStatusFilter || undefined)
      .pipe(
        finalize(() => {
          this.isLoading = false;
          this.cdr.markForCheck();
        }),
      )
      .subscribe({
        next: (res) => {
          this.orders = res.data ?? [];
          this.cdr.markForCheck();
        },
        error: (err) => {
          this.errorMessage = err?.error?.message || 'Failed to load orders.';
          this.orders = [];
          this.cdr.markForCheck();
        },
      });
  }

  onStatusChange(orderId: string, status: TOrderStatus) {
    this.errorMessage = '';
    this.successMessage = '';

    this._orderService.updateOrderStatus(orderId, status).subscribe({
      next: () => {
        this.successMessage = this.translate.instant('errors.statusUpdated');
        this.loadOrders();
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || this.translate.instant('errors.updateStatusFail');
        this.cdr.markForCheck();
      },
    });
  }

  getUserName(order: IOrder) {
    if (typeof order.user === 'string') {
      return this.translate.instant('common.na');
    }
    return order.user.name;
  }

  getUserEmail(order: IOrder) {
    if (typeof order.user === 'string') {
      return this.translate.instant('common.na');
    }
    return order.user.email;
  }

  paymentLabel(order: IOrder): string {
    if (order.paymentMethod === 'cash_on_delivery') {
      return this.translate.instant('payment.cashOnDelivery');
    }
    return order.paymentMethod ? String(order.paymentMethod) : this.translate.instant('payment.cashOnDelivery');
  }
}
