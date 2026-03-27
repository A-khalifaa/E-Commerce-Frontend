import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product-service';
import { IProduct, IProductsRes } from '../../core/models/product.model';
import { Product } from './product/product';
import { map, Observable, combineLatest } from 'rxjs';
import { shareReplay } from 'rxjs/operators';
import { AsyncPipe, CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [Product, AsyncPipe, CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  products!: Observable<IProduct[]>;

  constructor(
    private _productService: ProductService,
    private _route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const products$ = this._productService.getProducts().pipe(shareReplay(1));
    this.products = combineLatest([products$, this._route.queryParamMap]).pipe(
      map(([res, params]) => {
        const list = (res as IProductsRes)?.data ?? [];
        const q = (params.get('q') || '').trim().toLowerCase();
        if (!q) {
          return list;
        }
        return list.filter((p) => {
          const name = (p.name || '').toLowerCase();
          const desc = (p.desc || '').toLowerCase();
          return name.includes(q) || desc.includes(q);
        });
      })
    );
  }
}
