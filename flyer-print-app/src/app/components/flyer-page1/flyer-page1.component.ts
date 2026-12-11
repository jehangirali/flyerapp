import { CommonModule } from '@angular/common';
import { Component, Input, computed, signal } from '@angular/core';
import { Product, Shop } from '../../models/flyer.model';
import { PAGE1_ROWS } from '../../layout/menu-row-layout';
import { PAGE1_BACKGROUND, PAGE1_IMAGES } from '../../layout/decorations';
import { MenuRowComponent } from '../menu-row/menu-row.component';
import { formatPrice } from '../../layout/format.util';

@Component({
  selector: 'app-flyer-page1',
  standalone: true,
  imports: [CommonModule, MenuRowComponent],
  templateUrl: './flyer-page1.component.html',
  styleUrl: './flyer-page1.component.css',
})
export class FlyerPage1Component {
  private readonly shopSignal = signal<Shop | undefined>(undefined);

  @Input({ required: true }) set shop(value: Shop) {
    this.shopSignal.set(value);
  }

  readonly background = PAGE1_BACKGROUND;
  readonly images = PAGE1_IMAGES;
  readonly rows = PAGE1_ROWS;
  readonly formatPrice = formatPrice;

  readonly productsByCode = computed<Map<string, Product>>(() => {
    const shop = this.shopSignal();
    const map = new Map<string, Product>();
    if (!shop) {
      return map;
    }
    for (const category of shop.categories) {
      for (const product of category.products) {
        map.set(product.code, product);
      }
    }
    return map;
  });

  /** The "1 Meter XXL Pizza" promo product (code 100) - most of that block's design is static artwork. */
  readonly meterPizzaProduct = computed(() => this.productsByCode().get('100'));
}
