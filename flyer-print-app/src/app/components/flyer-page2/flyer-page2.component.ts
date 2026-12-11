import { CommonModule } from '@angular/common';
import { Component, Input, computed, signal } from '@angular/core';
import { Product, Shop } from '../../models/flyer.model';
import { PAGE2_DRINK_ROWS, PAGE2_ROWS } from '../../layout/menu-row-layout';
import { DAILY_OFFERS, PAGE2_BACKGROUND, PAGE2_IMAGES, SECONDARY_PHONE } from '../../layout/decorations';
import { MenuRowComponent } from '../menu-row/menu-row.component';
import { DrinkRowComponent } from '../drink-row/drink-row.component';
import { formatWorkingHours } from '../../layout/format.util';

@Component({
  selector: 'app-flyer-page2',
  standalone: true,
  imports: [CommonModule, MenuRowComponent, DrinkRowComponent],
  templateUrl: './flyer-page2.component.html',
  styleUrl: './flyer-page2.component.css',
})
export class FlyerPage2Component {
  private readonly shopSignal = signal<Shop | undefined>(undefined);

  @Input({ required: true }) set shop(value: Shop) {
    this.shopSignal.set(value);
  }

  readonly background = PAGE2_BACKGROUND;
  readonly images = PAGE2_IMAGES;
  readonly rows = PAGE2_ROWS;
  readonly drinkRows = PAGE2_DRINK_ROWS;
  readonly dailyOffers = DAILY_OFFERS;
  readonly secondaryPhone = SECONDARY_PHONE;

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

  readonly burgerCategory = computed(() =>
    this.shopSignal()?.categories.find((c) => c.unique_name === 'burger-snacks'),
  );

  readonly workingHoursLines = computed(() => {
    const shop = this.shopSignal();
    return shop ? formatWorkingHours(shop.working_hours) : [];
  });

  readonly deliveryNote = computed(() => {
    const shop = this.shopSignal();
    if (!shop) {
      return '';
    }
    const areas = shop.delivery_areas
      .map((area) => `bis ${area.city.match(/\d+/)?.[0] ?? '?'} KM = ${area.min_order_amount} €`)
      .join('  ·  ');
    return `Mindestbestellwert  ${areas}  ·  Lieferkosten = ${shop.delivery_areas[0]?.delivery_charges ?? 0} €`;
  });

  readonly address = computed(() => {
    const shop = this.shopSignal();
    return shop ? `${shop.street} · ${shop.postal_code} ${shop.city}`.toUpperCase() : '';
  });

  readonly telephone = computed(() => this.shopSignal()?.telephone ?? '');
}
