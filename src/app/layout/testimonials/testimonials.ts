import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { HttpErrorResponse } from '@angular/common/http';
import { TestimonialService } from '../../core/services/testimonial-service';
import { AuthService } from '../../core/services/auth-service';

@Component({
  selector: 'app-testimonials',
  imports: [CommonModule, TranslatePipe, ReactiveFormsModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly translate = inject(TranslateService);

  approved: { name: string; comment: string; rating?: number; createdAt?: string }[] = [];
  isLoading = false;
  loadError = '';
  isSubmitting = false;
  submitMessage = '';
  submitError = '';

  form = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(2)]),
    comment: new FormControl('', [Validators.required, Validators.minLength(10)]),
    rating: new FormControl<number | null>(5),
  });

  constructor(
    private _testimonialService: TestimonialService,
    private _authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.translate.onLangChange.subscribe(() => this.cdr.markForCheck());
    const user = this._authService.getUserData();
    if (user?.name) {
      this.form.patchValue({ name: user.name });
    }
    this.loadApproved();
  }

  loadApproved(): void {
    this.isLoading = true;
    this.loadError = '';
    this._testimonialService.getApproved().subscribe({
      next: (res) => {
        this.approved = res.data ?? [];
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.loadError = err?.error?.message || this.translate.instant('testimonialForm.loadError');
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isSubmitting = true;
    this.submitMessage = '';
    this.submitError = '';
    const v = this.form.getRawValue();
    let ratingNum: number | undefined;
    if (v.rating != null) {
      const n = Number(v.rating);
      if (!Number.isNaN(n) && n >= 1 && n <= 5) {
        ratingNum = n;
      }
    }
    this._testimonialService
      .submit({
        name: v.name!.trim(),
        comment: v.comment!.trim(),
        rating: ratingNum,
      })
      .subscribe({
        next: () => {
          this.submitMessage = this.translate.instant('testimonialForm.submitOk');
          this.form.patchValue({ comment: '' });
          this.isSubmitting = false;
          this.cdr.markForCheck();
        },
        error: (err: HttpErrorResponse) => {
          this.submitError =
            (typeof err.error?.message === 'string' ? err.error.message : null) ||
            (err.status === 0 ? this.translate.instant('errors.network') : this.translate.instant('testimonialForm.submitFail'));
          this.isSubmitting = false;
          this.cdr.markForCheck();
        },
      });
  }

  stars(n: number): string {
    return '⭐'.repeat(Math.min(5, Math.max(1, Math.round(n))));
  }
}
