import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product-service';
import { environment } from '../../../environment/environment';
import { CommonModule } from '@angular/common';
import { Product } from '../product-list/product/product';
import { CartService } from '../../core/services/cart-service';
import { TranslatePipe } from '@ngx-translate/core';


@Component({
  selector: 'app-product-details',
  imports: [Product, CommonModule, TranslatePipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit{
constructor(
  private _activetedRoute: ActivatedRoute,
  private _productService:ProductService,
  private _cdr:ChangeDetectorRef,
  private _cartService: CartService
){}

myProduct !: IProduct;

slug='';

staticLink = environment.staticFilesURL;

products!:IProduct[];

  ngOnInit(): void {
  //  this.slug = this._activetedRoute.snapshot.params['slug'];

this._activetedRoute.paramMap.subscribe(paramMap =>{

  this.slug = paramMap.get('slug')!

   this._productService.getProductDeails(this.slug).subscribe(res=>{
    this.myProduct = res.data;

    this._productService.getRelatedProducts(this.slug).subscribe(productsRes => {
      this.products = productsRes.data;

        this._cdr.detectChanges();
    })

   });

})

  }


addToCart() {
  if (this.myProduct && (this.myProduct.stock ?? 0) > 0) {
    this._cartService.addToCart(this.myProduct);
  }
}

inStock(): boolean {
  return (this.myProduct?.stock ?? 0) > 0;
}
}
