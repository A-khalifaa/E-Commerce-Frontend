import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth-service';
import { LanguageService } from './core/services/language.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  constructor(
    private _authService: AuthService,
    private _language: LanguageService,
  ) {}
  ngOnInit(): void {
    this._language.init();
    this._authService.authInit();
  }
  protected readonly title = signal('myStore');
}
