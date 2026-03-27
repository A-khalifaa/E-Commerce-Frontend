import { Injectable, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

const STORAGE_KEY = 'appLang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);

  /** BCP 47 locale for dates/numbers */
  dateLocale = 'en-US';

  init(): void {
    const stored = localStorage.getItem(STORAGE_KEY);
    const browser = this.translate.getBrowserLang();
    const lang =
      stored === 'ar' || stored === 'en'
        ? stored
        : browser?.toLowerCase().startsWith('ar')
          ? 'ar'
          : 'en';
    this.use(lang as 'en' | 'ar');
  }

  getCurrent(): 'en' | 'ar' {
    const s = localStorage.getItem(STORAGE_KEY);
    return s === 'ar' || s === 'en' ? s : 'en';
  }

  use(lang: 'en' | 'ar'): void {
    localStorage.setItem(STORAGE_KEY, lang);
    this.translate.use(lang).subscribe();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    this.dateLocale = lang === 'ar' ? 'ar-EG' : 'en-US';
  }

  toggle(): void {
    this.use(this.getCurrent() === 'ar' ? 'en' : 'ar');
  }
}
