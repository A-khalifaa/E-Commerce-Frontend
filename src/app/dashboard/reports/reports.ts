import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../core/services/report-service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-reports',
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class Reports implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly translate = inject(TranslateService);

  constructor(private _reportService: ReportService) {}

  startDate = '';
  endDate = '';
  isLoading = false;
  errorMessage = '';

  overall = {
    totalSalesAmount: 0,
    totalQuantity: 0,
    totalOfPurchases: 0,
  };
  topProducts: any[] = [];
  salesByUser: any[] = [];
  monthlySales: any[] = [];

  ngOnInit(): void {
    this.translate.onLangChange.subscribe(() => this.cdr.markForCheck());
    const t = new Date();
    const iso = t.toISOString().slice(0, 10);
    this.startDate = iso;
    this.endDate = iso;
    this.loadReport();
  }

  loadReport() {
    this.isLoading = true;
    this.errorMessage = '';
    this._reportService.getSalesReport(this.startDate || undefined, this.endDate || undefined).subscribe({
      next: (res) => {
        const payload = res.data?.[0];
        this.overall = payload?.ovarallStats?.[0] || {
          totalSalesAmount: 0,
          totalQuantity: 0,
          totalOfPurchases: 0,
        };
        this.topProducts = payload?.topProducts || [];
        this.salesByUser = payload?.salesByUser || [];
        this.monthlySales = payload?.monthlySales || [];
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || this.translate.instant('errors.loadReport');
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  clearDates() {
    this.startDate = '';
    this.endDate = '';
    this.loadReport();
  }
}
