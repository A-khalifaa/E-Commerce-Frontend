import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TestimonialService } from '../../core/services/testimonial-service';
import { ITestimonial, TTestimonialStatus } from '../../core/models/testimonial.model';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { LocalDatePipe } from '../../core/pipes/local-date.pipe';

@Component({
  selector: 'app-testimonial-moderation',
  imports: [CommonModule, FormsModule, TranslatePipe, LocalDatePipe],
  templateUrl: './testimonial-moderation.html',
  styleUrl: './testimonial-moderation.css',
})
export class TestimonialModeration implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly translate = inject(TranslateService);

  items: ITestimonial[] = [];
  isLoading = false;
  errorMessage = '';
  updatingId: string | null = null;

  readonly statusOptions: TTestimonialStatus[] = ['pending', 'approved', 'ignored'];

  constructor(private _testimonialService: TestimonialService) {}

  ngOnInit(): void {
    this.translate.onLangChange.subscribe(() => this.cdr.markForCheck());
    this.load();
  }

  load(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this._testimonialService.getAllForAdmin().subscribe({
      next: (res) => {
        this.items = res.data ?? [];
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || this.translate.instant('testimonialAdmin.loadError');
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  setStatus(item: ITestimonial, status: string): void {
    const st = status as TTestimonialStatus;
    if (item.status === st) {
      return;
    }
    this.updatingId = item._id;
    this._testimonialService.updateStatus(item._id, st).subscribe({
      next: (res) => {
        const idx = this.items.findIndex((x) => x._id === item._id);
        if (idx !== -1 && res.data) {
          this.items[idx] = res.data;
        }
        this.updatingId = null;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || this.translate.instant('testimonialAdmin.updateError');
        this.updatingId = null;
        this.cdr.markForCheck();
      },
    });
  }

  userLabel(item: ITestimonial): string {
    if (item.user && typeof item.user === 'object' && 'email' in item.user) {
      return `${item.user.name} (${item.user.email})`;
    }
    return this.translate.instant('testimonialAdmin.guest');
  }
}
