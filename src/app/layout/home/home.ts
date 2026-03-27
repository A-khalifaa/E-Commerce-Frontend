import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { ProductService } from '../../core/services/product-service';
import { Product } from '../product-list/product/product';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  imports: [Product, CommonModule, RouterLink, TranslatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);

  products: any[] = [];

  constructor(
    private productService: ProductService,
    private _authService: AuthService,
    private _router: Router
  ) {}

  ngOnInit() {
    const user = this._authService.getUserData();
    if (user?.role === 'admin') {
      this._router.navigate(['/dashboard/overview']);
      return;
    }

    this.productService.getProducts().subscribe({
      next: (res) => {
        this.products = Array.isArray(res?.data) ? res.data : [];
        this.cdr.markForCheck();
      },
      error: () => {
        this.products = [];
        this.cdr.markForCheck();
      },
    });
  }
}
