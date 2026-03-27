import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-about',
  imports: [RouterModule, TranslatePipe],
  templateUrl: './about.html',
  styleUrl: './about.css',
  standalone: true,
})
export class About {

}
