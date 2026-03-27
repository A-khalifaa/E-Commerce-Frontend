import { Component, Input } from '@angular/core';
import { IProduct } from '../../../core/models/product.model';
import { environment } from '../../../../environment/environment';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart-service';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-product',
  imports: [RouterLink, CommonModule, TranslatePipe],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
@Input() myProduct!:IProduct;
staticURL = environment.staticFilesURL;
constructor(private cartService: CartService) {}
addToCart(product: IProduct) {
  if ((product.stock ?? 0) <= 0) {
    return;
  }
  this.cartService.addToCart(product);
}

inStock(): boolean {
  return (this.myProduct?.stock ?? 0) > 0;
}
}
