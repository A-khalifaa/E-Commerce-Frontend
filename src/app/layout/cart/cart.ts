import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CartService } from '../../../app/core/services/cart-service';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environment/environment';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { OrderService } from '../../core/services/order-service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
  imports: [CommonModule, ReactiveFormsModule, TranslatePipe],
})
export class Cart implements OnInit {
  readonly cart = inject(CartService);
  private readonly _orderService = inject(OrderService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly translate = inject(TranslateService);

  staticURL = environment.staticFilesURL;

  orderError = '';
  orderSuccess = '';
  isSubmitting = false;

  checkoutForm: FormGroup = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    phone: new FormControl('', [Validators.required]),
    city: new FormControl('', [Validators.required]),
    addressLine: new FormControl('', [Validators.required, Validators.minLength(5)]),
  });

  ngOnInit(): void {
    this.cart.loadCart();
  }

  increase(i: number) {
    this.cart.increaseQuantity(i);
  }

  decrease(i: number) {
    this.cart.decreaseQuantity(i);
  }

  removeItem(index: number) {
    this.cart.removeItem(index);
  }

  clearCart() {
    this.cart.clearCart();
  }

  placeOrder() {
    const lines = this.cart.getCart();
    if (lines.length === 0) {
      this.orderError = this.translate.instant('errors.cartEmpty');
      return;
    }

    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      this.orderError = this.translate.instant('errors.shippingIncomplete');
      return;
    }

    this.orderError = '';
    this.orderSuccess = '';
    this.isSubmitting = true;

    const payload = {
      items: lines.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
      })),
      shippingAddress: this.checkoutForm.value,
    };

    this._orderService.createOrder(payload).subscribe({
      next: () => {
        this.orderSuccess = this.translate.instant('errors.orderPlaced');
        this.cart.clearCart();
        this.checkoutForm.reset();
        this.isSubmitting = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.orderError = err?.error?.message || this.translate.instant('errors.orderFailed');
        this.isSubmitting = false;
        this.cdr.markForCheck();
      },
    });
  }
}
