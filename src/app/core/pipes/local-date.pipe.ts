import { Pipe, PipeTransform, inject } from '@angular/core';
import { LanguageService } from '../services/language.service';

/** Formats dates with the active UI locale (updates when language changes). */
@Pipe({
  name: 'localDate',
  standalone: true,
  pure: false,
})
export class LocalDatePipe implements PipeTransform {
  private readonly lang = inject(LanguageService);

  transform(value: Date | string | number | null | undefined, format: 'medium' | 'mediumDate' = 'medium'): string {
    if (value == null || value === '') {
      return '';
    }
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) {
      return '';
    }
    const locale = this.lang.dateLocale;
    if (format === 'mediumDate') {
      return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(d);
    }
    return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(d);
  }
}
