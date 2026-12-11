import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FlyerDataService } from './services/flyer-data.service';
import { FlyerPage1Component } from './components/flyer-page1/flyer-page1.component';
import { FlyerPage2Component } from './components/flyer-page2/flyer-page2.component';

@Component({
  imports: [CommonModule, FlyerPage1Component, FlyerPage2Component],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly flyerData = inject(FlyerDataService);

  readonly shop = toSignal(this.flyerData.getShop());

  print(): void {
    window.print();
  }
}
