import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
import { ITokenData } from '../../../core/models/auth.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../core/services/cart-service';
import { filter } from 'rxjs/operators';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule, TranslatePipe],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly translate = inject(TranslateService);
  protected readonly i18n = inject(LanguageService);
  /** Cart badge uses `itemCount` signal (updates under zoneless CD). */
  protected readonly cart = inject(CartService);

  constructor(
    private _authService: AuthService,
    private _router: Router
  ) {}

  userData: ITokenData | null = null;
  searchQuery = '';

  ngOnInit(): void {
    this.translate.onLangChange.subscribe(() => this.cdr.markForCheck());
    this.userData = this._authService.getUserData();
    this.refreshCartCount();
    this._authService.getAuthData().subscribe((data) => {
      this.userData = data;
      this.cdr.markForCheck();
    });
    this.syncSearchFromUrl();
    this._router.events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd)).subscribe(() => {
      this.refreshCartCount();
      this.syncSearchFromUrl();
      this.cdr.markForCheck();
    });
    this.cart.cartChanged$.subscribe(() => {
      this.refreshCartCount();
    });
  }

  private syncSearchFromUrl(): void {
    const q = this._router.parseUrl(this._router.url).queryParams['q'];
    if (typeof q === 'string') {
      this.searchQuery = q;
    }
  }

  private refreshCartCount(): void {
    this.cart.loadCart();
  }

  onSearchSubmit(ev: Event): void {
    ev.preventDefault();
    const q = this.searchQuery.trim();
    if (!q) {
      this._router.navigate(['/products']);
      return;
    }
    this._router.navigate(['/products'], { queryParams: { q } });
  }

  logout(): void {
    this._authService.logout();
  }
}
