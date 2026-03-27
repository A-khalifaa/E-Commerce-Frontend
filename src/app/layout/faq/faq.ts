import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-faq',
  imports: [TranslatePipe],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  /** Keys under `faq.items.n.*` in i18n (1-based index). */
  readonly itemIndexes = [1, 2, 3, 4, 5, 6];
}
