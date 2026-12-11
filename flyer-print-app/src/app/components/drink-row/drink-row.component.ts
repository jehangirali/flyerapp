import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Product } from '../../models/flyer.model';
import { DrinkRowLayout } from '../../layout/menu-row-layout';
import { formatPrice, splitNameAndSize } from '../../layout/format.util';

@Component({
  selector: 'app-drink-row',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './drink-row.component.html',
  styleUrl: './drink-row.component.css',
})
export class DrinkRowComponent {
  @Input({ required: true }) layout!: DrinkRowLayout;
  @Input({ required: true }) product!: Product;

  readonly formatPrice = formatPrice;

  get parsed(): { label: string; size: string } {
    return splitNameAndSize(this.product.name);
  }
}
