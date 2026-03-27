import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ChangeDetectorRef, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../core/services/user-service';
import { OrderService } from '../../core/services/order-service';
import { AuthService } from '../../core/services/auth-service';
import { IOrder, TOrderStatus } from '../../core/models/order.model';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { LocalDatePipe } from '../../core/pipes/local-date.pipe';

@Component({
  selector: 'app-account',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, TranslatePipe, LocalDatePipe],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly translate = inject(TranslateService);

  /** Personal orders API is `user`-only; admins get 403 on `/orders/my`. */
  showOrdersSection = false;

  constructor(
    private _userService: UserService,
    private _orderService: OrderService,
    private _authService: AuthService,
    private _route: ActivatedRoute
  ) {}

  isLoading = false;
  isSaving = false;
  isChangingPassword = false;
  errorMessage = '';
  successMessage = '';
  passwordErrorMessage = '';
  passwordSuccessMessage = '';
  ordersError = '';
  orders: IOrder[] = [];
  cancellingId: string | null = null;
  orderActionMessage = '';

  accountForm: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
  });
  passwordForm: FormGroup = new FormGroup({
    currentPassword: new FormControl('', [Validators.required]),
    newPassword: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  ngOnInit(): void {
    this.translate.onLangChange.subscribe(() => this.cdr.markForCheck());
    this.showOrdersSection = this._authService.getUserData()?.role === 'user';

    this._route.fragment
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((fragment) => {
        if (fragment === 'my-orders') {
          queueMicrotask(() =>
            document.getElementById('my-orders')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
          );
        }
      });

    this.isLoading = true;
    this._userService.getMe().subscribe({
      next: (res) => {
        this.accountForm.patchValue({
          name: res.data.name,
          email: res.data.email,
        });
        this.showOrdersSection = res.data.role === 'user';
        this.isLoading = false;
        this.cdr.markForCheck();
        this.loadOrdersIfCustomer();
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || this.translate.instant('errors.loadProfile');
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  private loadOrdersIfCustomer(): void {
    if (!this.showOrdersSection) {
      this.orders = [];
      this.ordersError = '';
      return;
    }
    this._orderService.getMyOrders().subscribe({
      next: (res) => {
        this.orders = res.data ?? [];
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.ordersError = err?.error?.message || this.translate.instant('errors.loadOrders');
        this.cdr.markForCheck();
      },
    });
  }

  onSubmit() {
    if (this.accountForm.invalid) {
      this.accountForm.markAllAsTouched();
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';
    this.isSaving = true;

    this._userService.updateMe(this.accountForm.value).subscribe({
      next: (res) => {
        this.accountForm.patchValue({
          name: res.data.name,
          email: res.data.email,
        });
        this.successMessage = this.translate.instant('errors.profileOk');
        this.isSaving = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || this.translate.instant('errors.updateProfile');
        this.isSaving = false;
        this.cdr.markForCheck();
      },
    });
  }

  onPasswordSubmit() {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    this.passwordErrorMessage = '';
    this.passwordSuccessMessage = '';
    this.isChangingPassword = true;

    this._userService.changePassword(this.passwordForm.value).subscribe({
      next: (res) => {
        this.passwordSuccessMessage = res.message || this.translate.instant('errors.passwordOk');
        this.passwordForm.reset();
        this.isChangingPassword = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.passwordErrorMessage =
          err?.error?.message || err?.message || this.translate.instant('errors.passwordFail');
        this.isChangingPassword = false;
        this.cdr.markForCheck();
      },
    });
  }

  canCancelOrder(status: TOrderStatus): boolean {
    return status === 'pending' || status === 'confirmed';
  }

  cancelOrder(order: IOrder) {
    if (!this.canCancelOrder(order.status)) {
      return;
    }
    if (!confirm(this.translate.instant('account.confirmCancel'))) {
      return;
    }
    this.orderActionMessage = '';
    this.cancellingId = order._id;
    this._orderService.cancelMyOrder(order._id).subscribe({
      next: (res) => {
        const idx = this.orders.findIndex((o) => o._id === order._id);
        if (idx !== -1 && res.data) {
          this.orders[idx] = res.data;
        }
        this.orderActionMessage = 'Order cancelled.';
        this.cancellingId = null;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.orderActionMessage = err?.error?.message || this.translate.instant('errors.cancelFail');
        this.cancellingId = null;
        this.cdr.markForCheck();
      },
    });
  }
}
