import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { ProfitFormComponent } from './components/profit-form/profit-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, ProfitFormComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
}
