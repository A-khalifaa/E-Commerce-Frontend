import { Injectable, computed, signal } from '@angular/core';
import { Subject } from 'rxjs';
import { IProduct } from '../models/product.model';
import { ICartItem } from '../models/cart-item.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  /** Emits whenever cart contents change (e.g. other listeners). */
  private readonly cartChanged = new Subject<void>();
  readonly cartChanged$ = this.cartChanged.asObservable();

  /**
   * Sum of line quantities — signal so zoneless change detection updates the header badge immediately.
   */
  readonly itemCount = signal(0);

  /** Bumped on every cart mutation so `lines` recomputes under zoneless CD (cart page list + qty). */
  private readonly cartRevision = signal(0);

  /** Current cart lines — use in templates: `cart.lines()` */
  readonly lines = computed(() => {
    this.cartRevision();
    return this.cartItems;
  });

  cartItems: ICartItem[] = [];
  constructor() {
    this.loadCart();
  }

  private bumpRevision(): void {
    this.cartRevision.update((n) => n + 1);
  }

  private syncItemCount(): void {
    const n = this.cartItems.reduce((acc, item) => acc + item.quantity, 0);
    this.itemCount.set(n);
  }

  addToCart(product: IProduct) {
    const existingItem = this.cartItems.find((item) => item.product._id === product._id);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cartItems.push({ product, quantity: 1 });
    }

    this.saveCart();
  }
  getCart() {
    return this.cartItems;
  }

  increaseQuantity(index: number) {
    this.cartItems[index].quantity++;
    this.saveCart();
  }

  decreaseQuantity(index: number) {
    if (this.cartItems[index].quantity > 1) {
      this.cartItems[index].quantity--;
    }
    this.saveCart();
  }

  removeItem(index: number) {
    this.cartItems.splice(index, 1);
    this.saveCart();
  }

  clearCart() {
    this.cartItems = [];
    this.saveCart();
  }

  getTotal() {
    return this.cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }

  getCartItemCount(): number {
    return this.itemCount();
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
    this.syncItemCount();
    this.bumpRevision();
    this.cartChanged.next();
  }

  /** Re-read cart from localStorage (e.g. after navigation or another tab). */
  loadCart(): void {
    const data = localStorage.getItem('cart');
    if (data) {
      this.cartItems = JSON.parse(data);
    } else {
      this.cartItems = [];
    }
    this.syncItemCount();
    this.bumpRevision();
  }
}
