import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../core/services/auth-service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs/operators';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, RouterModule, TranslatePipe],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly translate = inject(TranslateService);

  constructor(
    private _router: Router,
    private _authService: AuthService,
    private _route: ActivatedRoute,
  ) {}

  loginForm: FormGroup = new FormGroup({
    email: new FormControl(''),
    password: new FormControl(''),
  });

  errorMessage = '';
  isSubmitting = false;

  onSubmit() {
    this.errorMessage = '';
    const returnUrl = this._route.snapshot.queryParams['returnUrl'];
    this.isSubmitting = true;
    this.cdr.markForCheck();

    this._authService
      .login(this.loginForm.value, returnUrl)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.cdr.markForCheck();
        }),
      )
      .subscribe({
        error: (err: HttpErrorResponse) => {
          const msg =
            typeof err.error?.message === 'string'
              ? err.error.message
              : err.status === 0
                ? this.translate.instant('errors.network')
                : this.translate.instant('errors.invalidLogin');
          this.errorMessage = msg;
          this.cdr.markForCheck();
        },
      });
  }

  cancel() {
    this._router.navigate(['/home']);
  }
}
