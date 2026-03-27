import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ICanComponentDeactivate } from '../../core/models/canDeactivate';
import { AuthService } from '../../core/services/auth-service';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-regist',
  imports: [ReactiveFormsModule, RouterModule, TranslatePipe],
  templateUrl: './regist.html',
  styleUrl: './regist.css',
})
export class Regist implements ICanComponentDeactivate {
  private readonly translate = inject(TranslateService);

  constructor(private _authService: AuthService, private _router: Router) {}
  canDeactivate() {
    if (this.signUpForm.dirty) {
      return confirm(this.translate.instant('errors.leaveSignup'));
    }
    return true;
  }

  signUpForm:FormGroup=new FormGroup({
    name:new FormControl(''),
    email:new FormControl(''),
    password:new FormControl('')

  })
  onSubmit() {
  const data = {
    ...this.signUpForm.value,
    role: 'user'
  };

  this._authService.register(data).subscribe({
    next: (res) => {
      console.log(res);

      this.signUpForm.markAsPristine();

      this._router.navigate(['/auth/login']);
    },
    error: (err) => {
      console.log(err.error);
    }
  });
}
}
